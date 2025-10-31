import { useParams } from 'next/navigation'

import { useNotifications } from '@/hooks/useNotifications'

import NotificationItem from './NotificationItem'
import { SkeletonItemNotification } from './SkeletonItemNotification'
import {useTranslations} from "next-intl";

export default function Notifications() {
	const { locale } = useParams()
	const { notifications, loading } = useNotifications(locale as string);
	
	const te = useTranslations("Store.Errors")

	return (
		<div className='pt-[60px] flex flex-col gap-3 pl-[100px] max-lg:pl-0 w-full max-[575px]:pt-3.5'>
			{loading && <SkeletonItemNotification />}

			{!notifications.length && <h3 className='text-center text-black'>{te("There are currently no notifications")}</h3>}
			
			{!loading && !!notifications.length &&
				notifications.slice(0, 10).map(({id, type, content}) => (
					<NotificationItem
						key={id}
						type={type}
						text={content}
					/>
				))}
		</div>
	)
}
