'use client'

import { useEffect, useState } from 'react'
import { useDailyQuests } from '@/hooks/useDailyQuests'
import QuestsItem from '../QuestsItem'
import { SkeletonItem } from '../Skeleton/SkeletonItem'
import {useTranslations} from "next-intl";
import { QuestItem } from '@/types/quest.types'
import { useParams } from 'next/navigation'

export default function Daily() {
  const {locale} = useParams()

	const { active, completed, loading } = useDailyQuests(`${locale}`)
	const tg = useTranslations("Store.Quests")

	const [completedLocal, setCompletedLocal] = useState<QuestItem[]>(completed ?? [])
	useEffect(() => setCompletedLocal(completed ?? []), [completed])

	const removeQuest = (rewardId: number) =>
		setCompletedLocal(prev => prev.filter(q => q.rewardId !== rewardId))

	const render = (list: QuestItem[], emptyText: string, withCollect: boolean) =>
		list.length ? (
			list.map(q => (
				<QuestsItem
					key={q.uid}
					props={q}
					onCollect={withCollect ? () => removeQuest(q.rewardId) : undefined}
				/>
			))
		) : (
			<p className='text-sm text-black/80'>{emptyText}</p>
		)

	return (
		<div className='pl-[100px] max-lg:pl-0'>
			<p className='text-sm'>
				<span className='text-black/80'>{tg("Tasks will be updated in")} </span>
				<span className='text-black'>24h</span>
			</p>

			<div className='flex flex-col gap-[60px] max-[575px]:gap-7'>
				<div className='relative flex flex-col gap-3 pt-5 before:content-[""]'>
					{loading ? (
						<>
							<SkeletonItem />
							<SkeletonItem />
							<SkeletonItem />
						</>
					) : (
						render(completedLocal, `${tg('No reward tasks')}`, true)
					)}
				</div>

				<div className='flex flex-col gap-3'>
					{loading ? (
						<>
							<SkeletonItem />
							<SkeletonItem />
						</>
					) : (
						render(active, `${tg('No active tasks today')}`, false)
					)}
				</div>
			</div>
		</div>
	)
}
