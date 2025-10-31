export const SkeletonCard = () => {
	return (
		<div className='w-full bg-black/10 rounded-[10px] p-4 max-[575px]:p-1 min-h-580px'>
			<div className='flex gap-2 items-center flex-col'>
				<div className='h-[293px] w-full bg-white rounded-xl mb-4 animate-pulse'></div>
				<div className='h-4 w-full bg-black/10 rounded-lg mb-4 animate-pulse'></div>
			</div>
		</div>
	)
}
