import Image from "next/image";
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

interface AddFundsItemProps {
  props: Plan,
  onClick: (id: number) => void,
  itemIcon?: (title: string) => void,
}

export default function AddFundsItem({props, onClick, itemIcon}: AddFundsItemProps) {
  const {id, internalCurrencyAmount, currencyEarnedAmount, priceUsd, title} = props;

  const icon = itemIcon && itemIcon(title);
  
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
      className="flex items-center justify-between w-full p-3 rounded-xl bg-white/60 border-2 border-white max-sm:p-1"
    >
      <div className="flex items-center gap-4">
        <div
          className="relative w-[60px] h-[60px] p-[3px] flex items-center justify-center bg-white rounded-xl
          max-sm:w-[50px] max-sm:h-[50px]"
        >
          <Image
            src={icon ? icon : "/store/add-funds/Crystals.webp"} alt={title} width={37} height={37}
            className="object-contain scale-[1.2]"
          />
        </div>

        <div className="text-xl font-bold max-sm:text-lg">
          {
            bundleAmounts ? (
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  <Image src="/store/add-funds/Coins.webp" alt="Coin" width={22} height={22}/>
                  <span>{Number(parseFloat(internalCurrencyAmount))}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Image src="/store/add-funds/Crystals.webp" alt="Coin" width={22} height={22}/>
                  <span>{Number(parseFloat(currencyEarnedAmount))}</span>
                </div>
              </div>
            
            ) : (
              <>
                {Number(currencyEarnedAmount) ? Number(parseFloat(currencyEarnedAmount)) : ""}
                {Number(internalCurrencyAmount) ? Number(parseFloat(internalCurrencyAmount)) : ""}
              </>
            )
          }
        </div>
      </div>
      
      <button
        className='btn'
        onClick={() => onClick(id)}
      >
        ${priceUsd}
      </button>
    </div>
  )
}