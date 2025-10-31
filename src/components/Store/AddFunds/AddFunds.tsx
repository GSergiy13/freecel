"use client"

import {useParams, useRouter, useSearchParams} from 'next/navigation'
import {ShopTabs} from "@/components/Store/ShopTabs";
import {useEffect, useMemo, useState} from "react";
import AddFundsShimmer from "@/components/Store/AddFunds/AddFundsShimmer";
import AddFundsItem from "@/components/Store/AddFunds/AddFundsItem";
import AddFundsModal from "@/components/Store/AddFunds/AddFundsModal";
import AddFundsModalForm from "@/components/Store/AddFunds/AddFundsModalForm";
import AddFundsStatus from "@/components/Store/AddFunds/AddFundsStatus";
import {useTranslations} from "next-intl";

interface TabsButtons {
  name: string
  href: string
}

const tabsButtons: TabsButtons[] = [
  { name: 'Crystals', href: '/store?menu=add-funds&tab=crystals' },
  { name: 'Coins', href: '/store?menu=add-funds&tab=coins' },
  { name: 'Bundles', href: '/store?menu=add-funds&tab=bundles' }
]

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

type Plans = {
  cristals: Plan[];
  coins: Plan[];
  box: Plan[];
};

export default function AddFunds() {
  const [modalId, setModalId] = useState<number | null>(null);
  const [modalForm, setModalForm] = useState<boolean>(false);
  const [results, setResults] = useState<Plans | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [statusPay, setStatusPay] = useState<null | string>(null);
  
  const {locale} = useParams();
  const query = useSearchParams()
  const router = useRouter();
  
  const tab = query.get('tab')
  const isCrystals: boolean = tab === 'crystals' || tab === null;
  const isCoins: boolean = tab === 'coins';
  const isBundles: boolean = tab === 'bundles';
  
  const coinName: string = isCoins ? "Coins" : isBundles ? "Bundles" :  "Crystals";

  const itemIcon = (title: string) => {
    if (title) {
      const iconType: string = tab ? tab : "crystals";
      
      if (title === "Crystal Starter" || title === "Small Pack" || title === "Starter Box") {
        return `/store/add-funds/${iconType}-1.webp`
      }

      if (title === "Crystal Small" || title === "Medium Pack" || title === "Small Stake") {
        return `/store/add-funds/${iconType}-2.webp`
      }
      
      if (title === "Crystal Medium" || title === "Large Pack" || title === "Full Combination") {
        return `/store/add-funds/${iconType}-3.webp`
      }
      
      if (title === "Crystal Big" || title === "XL Pack"|| title === "Winning Box") {
        return `/store/add-funds/${iconType}-4.webp`
      }
      
      if (title === "Crystal XL" || title === "Mega Pack" || title === "Royal Bank") {
        return `/store/add-funds/${iconType}-5.webp`
      }

      return `/store/add-funds/${iconType}-1.webp`
    }
  }
  
  const te = useTranslations("Store.Errors")
  const ta = useTranslations("Store.Add Funds")

  const handleModalId = (id: number) => setModalId(id);
  const closeModalId = () => setModalId(null);

  const openModalForm = () => setModalForm(true);
  const closeModalForm = () => setModalForm(false);

  useEffect(() => {
    (async () => {
      setLoading(true);

      try {
        const req = await fetch(`/api/shop/plans?lang=${locale}`)

        if (!req.ok) {
          console.log(te("Error failed to fetch plans"))
          return setResults(null)
        }

        const res = await req.json();

        setResults(res?.plans);
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false);
      }
    })()
  }, [locale, te]);

  const filterRes = useMemo(() => {
    if (modalId) {
      const arr = isCoins ? results?.coins : isBundles ? results?.box : results?.cristals;

      if (!arr) return null;
      return arr.filter((el) => el.id === modalId);
    }

    return null;
  }, [modalId, isCoins, results?.coins, results?.box, results?.cristals, isBundles]);
  
  useEffect(() => {
    if (modalForm || modalId) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
  }, [modalForm, modalId]);
  
  useEffect(() => {
    if (statusPay) {
      document.body.style.overflow = ""
    }
  }, [router, statusPay])

  if (statusPay) {
    return <AddFundsStatus
      coinName={coinName}
      filterRes={filterRes}
      statusPay={statusPay}
      closeModalId={closeModalId}
      closeModalForm={closeModalForm}
      setStatusPay={setStatusPay}
    />
  }
  
  return (
    <div className='flex flex-col w-full'>
      {
        modalId &&
          <>
            {
              !modalForm &&
                <AddFundsModal
                  closeModalId={closeModalId}
                  filterRes={filterRes}
                  coinName={coinName}
                  itemIcon={itemIcon}
                  openModalForm={openModalForm}
                />
            }

            {
              modalForm &&
                <AddFundsModalForm
                    closeModalId={closeModalId}
                    filterRes={filterRes}
                    closeModalForm={closeModalForm}
                    setStatusPay={setStatusPay}
                />
            }
          </>
      }

      <div
        className="max-w-[400px] mx-auto text-center pt-20 pb-10 flex flex-col gap-2
        max-sm:pt-[15px] max-sm:pb-5"
      >
        <h2 className="text-[32px] normal-case font-semibold max-sm:text-lg">{ta("Balance Replenishment")}</h2>
        <p className="text-sm text-black/80 leading-[142.857%]">
          {isCrystals
            ? ta("Select the required number of crystals")
            : isBundles ? ta("Select the required number of bundles")
            : ta("Select the required number of coins")}
        </p>
      </div>

      <ShopTabs tabsButtons={tabsButtons} />

      <div className='w-full max-w-[458px] mx-auto pt-5 max-sm:pt-2.5'>
        {isCrystals && (
          <div>
            {
              loading
                ? <AddFundsShimmer />
                : results?.cristals?.length ?
                  <ul className="flex flex-col gap-5">
                    {results.cristals
                      .sort((a, b) => Number(a.currencyEarnedAmount) - Number(b.currencyEarnedAmount))
                      .map((props) => (
                      <div key={props.id}>
                        <AddFundsItem props={props} onClick={handleModalId} itemIcon={itemIcon} />
                      </div>
                    ))}
                  </ul>
                : <p>{te("No data on funds")}</p>
            }
          </div>
        )}

        {isCoins && (
          <div>
            {
              loading
                ? <AddFundsShimmer />
                : results?.coins?.length ?
                  <ul className="flex flex-col gap-5">
                    {results.coins
                      .sort((a, b) => Number(a.currencyEarnedAmount) - Number(b.currencyEarnedAmount))
                      .map((props) => (
                      <div key={props.id}>
                        <AddFundsItem props={props} onClick={handleModalId} itemIcon={itemIcon} />
                      </div>
                    ))}
                  </ul>
                  : <p>{te("No data on funds")}</p>
            }
          </div>
        )}
        
        {isBundles && (
          <div>
            {
              loading
                ? <AddFundsShimmer />
                : results?.box?.length ?
                  <ul className="flex flex-col gap-5">
                    {results.box
                      .sort((a, b) => Number(a.currencyEarnedAmount) - Number(b.currencyEarnedAmount))
                      .map((props) => (
                        <div key={props.id}>
                          <AddFundsItem props={props} onClick={handleModalId} itemIcon={itemIcon} />
                        </div>
                      ))}
                  </ul>
                  : <p>{te("No data on funds")}</p>
            }
          </div>
        )}
      </div>
    </div>
  )
}
