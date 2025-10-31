import CardItem from '@/components/Blog/CardItem'
import { BlogPost } from '@/components/Blog/types'
import TryBlock from "@/components/Blog/TryBlock";

interface GuidesProps {
	results: BlogPost[]
	category: string
}

export default function Blog({ results, category }: GuidesProps) {
	return (
		<section className='relative min-h-full'>
			<div className='max-w-[1276px] px-4 mx-auto'>
				<div className="pt-[36px] pb-[100px] relative grid grid-cols-[1fr_314px] gap-11 max-lg:grid-cols-1 max-lg:gap-6">
					<div className='grid grid-cols-2 gap-x-[31px] gap-y-10 max-sm:grid-cols-1 max-lg:gap-6'>
						{results.length > 0 &&
							results?.map(item => {
								return (
									<CardItem
										key={item.id}
										slug={item.slug}
										imgSrs={item?.image?.url}
										title={item?.title}
										text={item?.excerpt}
										date={item?.publishedAt}
										category={category}
									/>
								)
							})}
					</div>
					
					<div className="relative">
						<TryBlock />
					</div>
				</div>
			</div>
		</section>
	)
}
