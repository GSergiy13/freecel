'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

import { useGeneralQuests } from '@/hooks/useGeneralQuests'

import QuestsItem from '../QuestsItem'
import { SkeletonItem } from '../Skeleton/SkeletonItem'

import type { QuestItem } from '@/types/quest.types'
import {useTranslations} from "next-intl";

export default function General() {
	const { locale } = useParams()
	const { reward, active, completed, loading } = useGeneralQuests(locale as string)
	
	const tg = useTranslations("Store.Quests")

	const [rewardLocal, setRewardLocal] = useState<QuestItem[]>(reward ?? [])
	const [completedLocal, setCompletedLocal] = useState<QuestItem[]>(completed ?? [])

	useEffect(() => setRewardLocal(reward ?? []), [reward])
	useEffect(() => setCompletedLocal(completed ?? []), [completed])

	const removeRewardQuest = (id: number) =>
		setRewardLocal(prev => prev.filter(q => q.rewardId !== id))

	const removeCompletedQuest = (id: number) =>
		setCompletedLocal(prev => prev.filter(q => q.rewardId !== id))

	const renderList = (list: QuestItem[], emptyText: string, onCollect?: (id: number) => void) =>
		list.length ? (
			list.map(q => (
				<QuestsItem
					key={q.uid}
					props={q}
					onCollect={onCollect ? () => onCollect(q.rewardId) : undefined}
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
						renderList(rewardLocal, `${tg('No reward tasks')}`, removeRewardQuest)
					)}
				</div>

				<div className='flex flex-col gap-3'>
					{loading ? (
						<>
							<SkeletonItem />
							<SkeletonItem />
						</>
					) : (
						renderList(active, `${tg('No active tasks today')}`)
					)}
				</div>

				<div className='relative flex flex-col gap-3 before:content-[""]'>
					{loading ? (
						<SkeletonItem />
					) : (
						renderList(completedLocal, `${tg('No completed tasks')}`, removeCompletedQuest)
					)}
				</div>
			</div>
		</div>
	)
}
