import Image from "next/image";
import {useTranslations} from "next-intl";
import {useMemo} from "react";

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

interface AddFundsModalProps {
  closeModalId: () => void,
  filterRes: null | Plan[],
  coinName?: string,
  itemIcon?: (title: string) => void,
  openModalForm?: () => void
}

export default function AddFundsModal({closeModalId, filterRes, coinName, itemIcon, openModalForm}: AddFundsModalProps) {
  const t = useTranslations("Store")
  const ta = useTranslations("Store.Add Funds")
  const tt = useTranslations("Store.Tabs")
  
  const { currencyEarnedAmount, title, internalCurrencyAmount } = filterRes &&
    filterRes.length > 0
      ? filterRes[0]
      : { currencyEarnedAmount: "", title: "", internalCurrencyAmount: "" };
  
  const icon = (itemIcon && title) && itemIcon(title)
  
  const bundleAmounts = useMemo(() => {
    if (Number(internalCurrencyAmount) && Number(currencyEarnedAmount)) {
      return {
        internalCurrencyAmount: Number(parseFloat(internalCurrencyAmount)),
        currencyEarnedAmount: Number(parseFloat(currencyEarnedAmount))
      }
    }
    
    return  null
  }, [currencyEarnedAmount, internalCurrencyAmount])

  return (
    <div
      className='fixed z-[110] inset-0 flex justify-center items-center backdrop-blur-[2px] p-5'
      style={{background: 'rgba(14, 14, 14, 0.5)'}}
    >
      <div
        className='relative bg-white rounded-[40px] p-5 w-full max-w-[299px] translate-x-[160px]
        border border-white/20 flex flex-col gap-6 max-lg:translate-x-0'
      >
        <button
          className="absolute right-2.5 top-2.5 w-[30px] h-[30px] flex items-center justify-center
          rounded-[100px] bg-[rgba(255,_255,_255,_0.05)]"
          onClick={closeModalId}
        >
          <Image src="/icons/close.svg" alt='CLose' width={16} height={16}/>
        </button>

        <div className="flex flex-col gap-3 text-center text-white">
          <h2 className="text-[32px] text-black font-bold leading-[130%]">{ta("Add Funds")}</h2>
          <h4 className="text-[17px] text-black font-bold">{ta("Congrats")}</h4>
        </div>

        <div>
          <div
            className="relative flex items-center justify-center p-1 rounded-xl w-[120px] h-[120px] bg-[#0000000D] mx-auto overflow-hidden">
            <Image src={icon ? icon : ""} alt={title} width={90} height={90} className="reltive z-[2]"/>
          </div>

          <h4 className="text-[17px] font-bold text-center pt-2.5">
            {
              bundleAmounts ? (
                <div className="flex items-center justify-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <span>{Number(parseFloat(internalCurrencyAmount))}</span> {tt("Coins")} + {" "}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>{Number(parseFloat(currencyEarnedAmount))}</span> {tt("Crystals")}
                  </div>
                </div>
              ) : (
                <>
                  {Number(currencyEarnedAmount) ? `${Number(parseFloat(currencyEarnedAmount))} ${coinName}`: ""}
                  {Number(internalCurrencyAmount) ? `${Number(parseFloat(internalCurrencyAmount))} ${coinName}` : ""}
                </>
              )
            }
          </h4>
        </div>


        <button
          className='btn h-[51px]'
          onClick={openModalForm}
        >
          {t("Continue")}
        </button>
      </div>
    </div>
  )
}