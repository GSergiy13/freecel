import Image from "next/image";

import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "./stripePromise";
import CheckoutForm from "@/components/Store/AddFunds/Form/CheckoutForm";
import GoogleApplePayButton from "@/components/Store/AddFunds/Form/GoogleApplePayButton";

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

interface AddFundsModalFormProps {
  closeModalId: () => void,
  filterRes: null | Plan[],
  closeModalForm: () => void,
  setStatusPay: (string: string) => void
}

const payIcons: string[] = ["master-card", "google-pay-black", "visa", "apple-pay-black"];

export default function AddFundsModalForm({closeModalId, filterRes, closeModalForm, setStatusPay}: AddFundsModalFormProps) {
  return (
    <div
      className='fixed z-[100] inset-0 flex justify-center items-center backdrop-blur-[4px] p-1.5'
      style={{background: 'rgba(14, 14, 14, 0.5)'}}
    >
      <div
        className='relative bg-white/60 rounded-[40px] p-[30px] w-full max-w-[600px] translate-x-[160px] backdrop-blur-[14px]
          border-2 border-white flex flex-col gap-6 max-lg:translate-x-0 max-sm:px-3 max-sm:py-4 max-sm:max-w-[362px]
          max-sm:gap-4'
      >
        <button
          className="absolute right-4 top-4 w-[30px] h-[30px] flex items-center justify-center
            rounded-[100px] bg-black/10"
          onClick={() => {
            closeModalId()
            closeModalForm()
          }}
        >
          <Image src="/icons/close.svg" alt='CLose' width={16} height={16}/>
        </button>

        <ul
          className="flex items-center justify-between mt-[30px] max-sm:mt-[34px]"
          style={{
            background: "linear-gradient(90deg, rgba(23, 36, 64, 0.00) 0%, rgba(195, 199, 206, 0.03) 21.7%, " +
              "rgba(255, 255, 255, 0.04) 52.83%, rgba(190, 194, 202, 0.03) 80.18%, rgba(23, 36, 64, 0.00) 100%)"
          }}
        >
          {payIcons.map((icon) => (
            <li
              key={icon}
              className="relative"
            >
              <Image
                src={`/store/add-funds/${icon}.svg`} alt='CLose' width={72} height={48}
                className="px-3 py-2.5 max-sm:w-[36px] max-sm:h-[24px] max-sm:p-0"
              />
            </li>
          ))}
        </ul>

        <Elements stripe={stripePromise}>
          <CheckoutForm setStatusPay={setStatusPay} filterRes={filterRes} />
          <GoogleApplePayButton setStatusPay={setStatusPay} filterRes={filterRes} />
        </Elements>
      </div>
    </div>
  )
}