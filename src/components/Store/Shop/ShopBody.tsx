import { useParams, useSearchParams } from 'next/navigation'

import { useShop } from '@/hooks/useShop'

import CardItem from './CardItem'
import { ShopTabs } from '../ShopTabs'
import { SkeletonCard } from './SkeletonCard'
import {useTranslations} from "next-intl";
import ShopWarning from "@/components/Store/Shop/ShopWarning";

interface TabsButtons {
	name: string
	href: string
}

const tabsButtons: TabsButtons[] = [
	{ name: 'Catalog', href: '/store?menu=shop&tab=catalog' },
	{ name: 'Purchased', href: '/store?menu=shop&tab=purchased' }
]

export default function ShopBody() {
	const { locale } = useParams()
	const query = useSearchParams()
	const tab = query.get('tab')

	const isCatalog = tab === 'catalog' || tab === null
	const isPurchased = tab === 'purchased'
	
	const te = useTranslations("Store.Errors")
	

	const { catalog, purchased, loadingCatalog, loadingPurchased, refetchPurchased  } = useShop(
		locale as string,
		tab as string
	)
	
	const filteredCatalog = catalog?.products?.filter(
		item => !purchased?.data?.some(p => p.id === item.id)
	)
	
	const temp: string = "temp"
	
	if (temp === "temp") {
		return <ShopWarning />
	}
	
	return (
		<div className='flex flex-col w-full'>
			<ShopTabs tabsButtons={tabsButtons}/>
			
			<div
				className='grid grid-cols-3 gap-5 max-[1200px]:grid-cols-2 max-lg:grid-cols-3
         max-[900px]:grid-cols-2 max-[575px]:grid-cols-2 max-[575px]:gap-2'
			>
			{isCatalog && (
					<>
						{loadingCatalog && (
							<>
								<SkeletonCard /> <SkeletonCard /> <SkeletonCard />
							</>
						)}
						{!loadingCatalog &&
							filteredCatalog?.map((item) => (
								<CardItem
									key={`catalog-${item.id}`}
									id={item.id}
									name={item.name}
									coins={item.price}
									img={item.image}
									onBuySuccess={refetchPurchased}
								/>
							))}
					</>
				)}

				{isPurchased && (
					<>
						{loadingPurchased && <SkeletonCard />}
						{purchased?.data?.length === 0 && !loadingCatalog && (
							<div className='col-span-3 text-center text-black'>{te("No products available")}</div>
						)}
						{!loadingPurchased &&
							purchased?.data?.map((item, index) => {
								return (
									<CardItem
										key={`purchased-${item.id}-${index}`}
										id={item.id}
										name={item.name}
										coins={item.price}
										img={item.image}
										buy
									/>
								)
							})}
					</>
				)}
			</div>
		</div>
	)
}
