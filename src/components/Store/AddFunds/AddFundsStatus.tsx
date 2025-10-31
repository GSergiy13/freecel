import Image from "next/image";
import {useMemo} from "react";
import {useTranslations} from "next-intl";

type Plan = {
  id: number;
  title: string;
  priceUsd: string;
  currencyEarnedAmount: string;
  internalCurrencyAmount: string
  currencyCode: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

interface AddFundsStatusProps {
  coinName: string,
  filterRes?: null | Plan[],
  statusPay: string | null,
  closeModalId: () => void,
  closeModalForm: () => void,
  setStatusPay?: (value: (((prevState: (string | null)) => (string | null)) | string | null)) => void
}

export default function AddFundsStatus({coinName, filterRes, statusPay, closeModalId, closeModalForm, setStatusPay}: AddFundsStatusProps) {
  const t = useTranslations("Store")
  const ta = useTranslations("Store.Add Funds")
  
  const props = useMemo(() => {
    if (filterRes) {
      const {currencyEarnedAmount, internalCurrencyAmount} = filterRes?.[0];
      
      if (Number(currencyEarnedAmount) && Number(internalCurrencyAmount)) {
        return {currencyEarnedAmount, internalCurrencyAmount}
      }
      
      if (Number(currencyEarnedAmount)) {
        return {currencyEarnedAmount}
      }
      
      if (Number(internalCurrencyAmount)) {
        return {internalCurrencyAmount}
      }
    }

  }, [filterRes]);

  const isOk = statusPay && statusPay === "ok";

  const titleStatus: string = isOk ? `${ta("Congratulations")}` : "Oops!";
  const textStatus: string = isOk ? `${ta("Your account has been")}` : `${ta("Payment failed Please")}`;
  
  const isBundlesCoinName = coinName === "Bundles"

  return (
    <div className='flex items-center w-full min-h-full'>
      <div className="max-w-[299px] mx-auto max-sm:pt-[60px]">
        <div className="relative w-[244px] h-[244px] mx-auto max-sm:w-[66px] max-sm:h-[66px]">
          <Image
            src={`/store/add-funds/${isOk ? "ok" : "error"}.webp`} alt="Icon" fill
            className="absolute w-full h-full left-0 top-0 object-contain"
          />
        </div>

        <div className="text-center text-black max-sm:pt-6">
          <h4 className="text-[32px] font-medium leading-[120%] max-sm:text-2xl">
            {titleStatus}
          </h4>
          <p className="text-lg pt-3 max-sm:text-base">
            {textStatus}
          </p>
          <div className="flex items-center justify-center gap-2 pt-6">
            <div className="flex items-center gap-6 text-[40px] font-bold whitespace-nowrap max-sm:text-[32px]">
              {props?.internalCurrencyAmount && (
                <div className="flex items-center gap-1.5">
                  <Image
                    src={`/store/add-funds/${isBundlesCoinName ? "Coins" : coinName}.webp`} alt="Icon" width={40} height={40}
                  />
                  {Number(parseFloat(props?.internalCurrencyAmount))}
                </div>
              )}
              {props?.currencyEarnedAmount && (
                <div className="flex items-center gap-1.5">
                  <Image
                    src={`/store/add-funds/${isBundlesCoinName ? "Crystals" : coinName}.webp`} alt="Icon" width={40} height={40}
                  />
                  {Number(parseFloat(props?.currencyEarnedAmount))}
                </div>
              )}
            </div>
          </div>
        </div>

        {
          isOk
            ? <button
                className='btn h-[55px] w-full mt-8'
                onClick={() => {
                  closeModalId();
                  closeModalForm();

                  if (setStatusPay) {
                    setStatusPay(null)
                  }
                }}
              >
                {t("Continue")}
              </button>

            : <div className="grid grid-cols-2 gap-5 mt-8 mx-[-55px]">
                <button
                  className='btn-transparent h-[55px] !w-full min-w-[180px]'
                  onClick={() => {
                    closeModalId();
                    closeModalForm();

                    if (setStatusPay) {
                      setStatusPay(null)
                    }
                  }}
                >
                  {t("Cancel")}
                </button>
                <button
                  className='btn h-[55px] !w-full min-w-[180px]'
                  onClick={() => {
                    if (setStatusPay) {
                      setStatusPay(null)
                    }
                  }}
                >
                  {t("Retry")}
                </button>
              </div>
        }
      </div>
    </div>
  )
}