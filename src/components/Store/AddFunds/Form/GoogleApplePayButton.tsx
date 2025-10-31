import React, { useEffect, useState } from "react";
import { PaymentRequest } from '@stripe/stripe-js';
import { useStripe, PaymentRequestButtonElement } from "@stripe/react-stripe-js";
import {useSelector} from "react-redux";
import {RootState} from "@/store"; // useElements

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

interface GoogleApplePayButtonProps {
  setStatusPay: (statusPay: string) => void;
  filterRes: null | Plan[]
}

const BASE_URL = process.env.NEXT_PUBLIC_URL_UPLOAD;

const GoogleApplePayButton = ({setStatusPay, filterRes}: GoogleApplePayButtonProps) => {
  const stripe = useStripe();
  // const elements = useElements();
  const [paymentRequest, setPaymentRequest] = useState<PaymentRequest | null>(null);
  const [canUsePaymentRequest, setCanUsePaymentRequest] = useState(false);
  
  const userData = useSelector((state: RootState) => state.user);
  const currentUserId = userData?.data?.find(
    (item) => item.key === "id"
  )?.value;

  useEffect(() => {
    if (!stripe || !filterRes?.length) return;

    const {priceUsd, id} = filterRes?.[0];

    const pr = stripe.paymentRequest({
      country: "US",
      currency: "usd",
      total: {
        label: "Оплата монет",
        amount: Math.round(Number(priceUsd) * 100),
      },
      requestPayerName: true,
      requestPayerEmail: true,
    });

    pr.canMakePayment().then((result) => {
      if (result) {
        setPaymentRequest(pr);
        setCanUsePaymentRequest(true);
      }
    });

    pr.on("paymentmethod", async (ev) => {
      try {
        const res = await fetch(`${BASE_URL}/payments/create-payment-intent`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ planId: id, userId: currentUserId, amount: Math.round(Number(priceUsd) * 100)}),
        });

        const data = await res.json();
        if (!data.clientSecret) throw new Error("Client secret не повернуто");

        const { error: confirmError } = await stripe.confirmCardPayment(data.clientSecret, {
          payment_method: ev.paymentMethod.id,
        }, { handleActions: false });

        if (confirmError) {
          ev.complete("fail");
          console.log(`❌ ${confirmError.message}`);
          setStatusPay("error");
          return;
        }

        ev.complete("success");

        const result = await stripe.confirmCardPayment(data.clientSecret);

        if (result.paymentIntent && result.paymentIntent.status === "succeeded") {
          console.log("✅ Оплата пройшла через GPay / Apple Pay");
          setStatusPay("ok");
        } else if (result.paymentIntent) {
          console.log(`⚠️ Статус: ${result.paymentIntent.status}`);
        } else {
          console.log("❌ PaymentIntent is undefined");
          setStatusPay("error");
        }

      } catch (err) {
        ev.complete("fail");

        if (err instanceof Error) {
          console.log(`❌ Помилка: ${err.message}`);
        } else {
          console.log("❌ Невідома помилка", err);
        }

        setStatusPay("error");
      }
    });

    setPaymentRequest(pr);

    return () => {
      pr.off("paymentmethod");
    };
  }, [stripe, filterRes, setStatusPay, currentUserId]);

  if (!canUsePaymentRequest || !paymentRequest) {
    return null;
  }

  return (
    <div className="flex items-center justify-between gap-3 pt-6 border-t border-white/10 max-sm:pt-4">
      <PaymentRequestButtonElement
        options={{
          paymentRequest,
          style: {
            paymentRequestButton: {
              type: "buy",
              theme: "dark",
              height: "50px",
              buttonSpacing: "24px"
            },
          },
        }}
        className="w-full rounded-lg transition duration-300 active:scale-95 hover:opacity-80"
      />
    </div>
  );
};

export default GoogleApplePayButton;


// <div className="flex items-center justify-between gap-3 pt-6 mt-6 border-t border-white/10 max-sm:pt-4 max-sm:mt-4">
//   {buttons.map((button, index) => (
//     <button
//       key={button}
//       className={`flex items-center justify-center gap-2.5 px-2 h-[50px] w-full rounded-lg transition duration-300
//               active:scale-95 hover:opacity-80
//               ${index === 1 ? "bg-[#00D66F]" : "bg-white"}`}
//       style={index === 1 ? {boxShadow: "0px 4px 0px 0px #1A315B, 0px 10px 20px 0px rgba(54, 102, 191, 0.20)"} : undefined}
//     >
//               <span
//                 className={`text-black font-bold whitespace-nowrap max-sm:hidden ${index === 1 ? "text-base" : "text-lg"}`}>
//                 Pay With
//               </span>
//       <Image
//         src={`/store/add-funds/${button}.svg`} alt={button} width={72} height={24}
//         className={`${index === 1 ? "w-[72x] h-[24px]" : index === 2 ? "w-[61x] h-[23px]" : "w-[59px] h-[27px]"}`}
//       />
//     </button>
//   ))}
// </div>
// </div>