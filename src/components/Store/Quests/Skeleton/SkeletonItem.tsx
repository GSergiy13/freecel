export const SkeletonItem = () => {
	return (
		<div className='flex gap-2 items-center'>
			<div className='h-16 min-w-16 bg-black/10 rounded-xl mb-4 animate-pulse'></div>
			<div className='h-16 w-full bg-black/10 rounded-lg mb-4 animate-pulse'></div>
		</div>
	)
}
