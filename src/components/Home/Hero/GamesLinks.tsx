import Image from 'next/image'

import { Locale } from '@/app/[locale]/types'

interface GameItems {
	img: string
	link: string
	name: string
	bg: string
}

const gameItems: GameItems[] = [
	{
		img: '/hero/sudoku.webp',
		link: 'https://sudoku.online',
		name: 'sudoku',
		bg: 'linear-gradient(180deg, #193741 0%, #162027 100%)'
	},
	{
		img: '/hero/minesweeper.webp',
		link: 'https://minesweeper.game',
		name: 'minesweeper',
		bg: 'linear-gradient(180deg, #753fc5 0%, #4f2390 100%)'
	},
	{
		img: '/hero/mahjong.webp',
		link: 'https://mahjong.cards',
		name: 'mahjong',
		bg: 'linear-gradient(180deg, #432f35 0%, #2b2830 100%)'
	},
	{
		img: '/hero/yahtzee.webp',
		link: 'https://yahtzee.game',
		name: 'yahtzee',
		bg: 'linear-gradient(180deg, #52d0ed 0%, #34b6d3 100%)'
	},
	{
		img: '/hero/hearts.webp',
		link: 'https://hearts.game',
		name: 'hearts',
		bg: 'linear-gradient(180deg, #25253e 0%, #14151f 100%)'
	}
]

const shuffleArray = (array: GameItems[]): GameItems[] => {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[array[i], array[j]] = [array[j], array[i]]
	}
	return array
}

export default function GamesLinks({ locale }: { locale: Locale }) {
	return (
		<ul className='grid grid-cols-[repeat(auto-fit,_minmax(150px,_1fr))] gap-2'>
			{shuffleArray(gameItems).map((item, index) => (
				<li
					key={index}
					style={{ background: item.bg }}
					className='rounded-[10px] overflow-hidden'
				>
					<a
						href={`${item.link}/${locale === 'en' ? '' : locale}`}
						className='block relative h-[94px] rounded-xl overflow-hidden'
						target='_blank'
						rel='noreferrer noopener'
					>
						<Image
							src={item.img}
							alt={item.name}
							fill
							sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
							className='absolute w-full h-full object-contain flex justify-center items-center px-2 py-3'
						/>
					</a>
				</li>
			))}
		</ul>
	)
}
