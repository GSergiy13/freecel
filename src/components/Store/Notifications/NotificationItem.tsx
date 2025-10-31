import Image from 'next/image'

type NotificationType = 'welcome' | 'rewards' | 'user-update' | 'quest' | 'tournament'

interface NotificationItemProps {
	text: string
	type: NotificationType
}

export default function NotificationItem({ text, type }: NotificationItemProps) {
	
	return (
		<div className='flex items-center gap-5 max-[575px]:gap-3'>
			<div
				className='min-w-16 h-16 rounded-xl flex justify-center items-center
          max-[575px]:min-w-[50px] max-[575px]:h-[50px]'
				style={{background: "radial-gradient(46.79% 84.43% at 50% 100.01%, #273B73 0%, #152248 100%)"}}
			>
				<Image
					src={'/icons/notifications/' + type + '.svg'}
					alt='Icon'
					width={30}
					height={30}
					className='max-[575px]:w-6 max-[575px]:h-6'
				/>
			</div>

			<p
				className='font-medium max-[575px]:text-sm'
				dangerouslySetInnerHTML={{ __html: text }}
			/>
		</div>
	)
}
