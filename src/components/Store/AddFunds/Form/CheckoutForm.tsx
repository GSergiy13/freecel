import { useStripe, useElements, CardNumberElement, CardExpiryElement, CardCvcElement } from "@stripe/react-stripe-js";
import React, {useState} from "react";
import {useTranslations} from "next-intl";
import {useSelector} from "react-redux";
import {RootState} from "@/store";

type Plan = {
  id: number;
  title: string;
  priceUsd: string;
  currencyEarnedAmount: string;
  internalCurrencyAmount: string;
  currencyCode: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

interface CheckoutFormProps {
  setStatusPay: (statusPay: string) => void;
  filterRes: null | Plan[]
}

const CARD_OPTIONS = {
  style: {
    base: {
      color: "#000",
      fontSize: "16px",
      "::placeholder": {
        color: "#ACACAC",
      },
    },
    invalid: {
      color: "#fa755a",
    },
  },
};

const BASE_URL = process.env.NEXT_PUBLIC_URL_UPLOAD;

const CheckoutForm = ({setStatusPay, filterRes}: CheckoutFormProps) => {
  const [loading, setLoading] = useState(false);
  const stripe = useStripe();
  const elements = useElements();
  
  const userData = useSelector((state: RootState) => state.user);
  const currentUserId = userData?.data?.find(
    (item) => item.key === "id"
  )?.value;
  
  const te = useTranslations("Store.Errors")
  const ta = useTranslations("Store.Add Funds")
  
  const [cardComplete, setCardComplete] = useState({
    number: false,
    expiry: false,
    cvc: false
  });
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!filterRes?.length) return;
    if (!stripe || !elements || !currentUserId) return;

    if (!cardComplete.number || !cardComplete.expiry || !cardComplete.cvc) {
      alert(te("Please fill in all card"));
      return;
    }

    console.log("🔄 Making a payment...")
    setLoading(true)
    
    const { priceUsd, id} = filterRes?.[0];

    const cardElement = elements.getElement(CardNumberElement);
    if (!cardElement) {
      console.error("Card Element is not available");
      setStatusPay("error");
      setLoading(false);
      return;
    }

    const res = await fetch(`${BASE_URL}/payments/create-payment-intent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        planId: id,
        userId: currentUserId,
        amount: Math.round(parseFloat(priceUsd) * 100)
      }),
    });

    const data = await res.json();

    if (!data.clientSecret) {
      console.log("❌ Failed to get clientSecret")
      setStatusPay("error");
      setLoading(false);
      return;
    }

    const result = await stripe.confirmCardPayment(data.clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: {
          name: 'Test User'
        },
      },
    });
    
    if (result.error) {
      console.error("Payment error:", result.error);
      setStatusPay("error");
    } else if (result.paymentIntent) {
      if (result.paymentIntent.status === "succeeded") {
        console.log("✅ Payment successful");
        setStatusPay("ok");
      } else if (result.paymentIntent.status === "requires_action") {
        console.log("⚠️ Requires additional action (3DS)");
      } else {
        console.log("⚠️ Payment status:", result.paymentIntent.status);
        setStatusPay("error");
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 max-sm:gap-4"
    >
      <div className="flex flex-col gap-6 max-sm:gap-4">
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm text-white pl-4">{ta("Card Number")}</label>
          <div
            className="flex items-center gap-2.5 bg-white border-2 border-white h-[56px] px-[18px] rounded-[100px] max-sm:h-[43px]"
          >
            <CardNumberElement
              options={CARD_OPTIONS}
              className="bg-transparent border-none font-medium outline-none w-full"
              onChange={(e) => {
                setCardComplete((prev) => ({ ...prev, number: e.complete }));
              }}
            />
          </div>
        </div>

        <div className="flex gap-6">
          <div className="w-full flex flex-col gap-2">
            <label className="text-sm text-white pl-4">{ta("Month and Year")}</label>
            <div
              className="flex items-center gap-2.5 bg-white border-2 border-white h-[56px] px-[18px] rounded-[100px] max-sm:h-[43px]"
            >
              <CardExpiryElement
                options={CARD_OPTIONS}
                className="bg-transparent border-none font-medium outline-none w-full"
                onChange={(e) => {
                  setCardComplete((prev) => ({ ...prev, expiry: e.complete }));
                }}
              />
            </div>
          </div>

          <div className="w-full flex flex-col gap-2">
            <label className="text-sm text-white pl-4">CVC/CVV</label>
            <div
              className="flex items-center gap-2.5 bg-white border-2 border-white h-[56px] px-[18px] rounded-[100px] max-sm:h-[43px]"
            >
              <CardCvcElement
                options={CARD_OPTIONS}
                className="bg-transparent border-none font-medium outline-none w-full"
                onChange={(e) => {
                  setCardComplete((prev) => ({ ...prev, cvc: e.complete }));
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <button
        className={`btn h-[51px]
        ${loading ? "pointer-events-none" : "pointer-events-all"}`}
        disabled={loading}
        type="submit"
      >
        {loading ? `${ta("Creating payment")}` : `${ta("Pay")}`}
      </button>
    </form>
  );
};

export default CheckoutForm;