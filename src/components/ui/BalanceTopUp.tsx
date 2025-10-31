'use client'

import { CSSProperties, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { clearLastTopUp } from '@/store/slices/balanceSlice'

import type { RootState } from '@/store'

const COINS = [
	{ x: -100, y: -105, d: 0.3 },
	{ x: -70, y: -90, d: 0.1 },
	{ x: -30, y: -125, d: 0 },
	{ x: 10, y: -130, d: 0.2 },
	{ x: 30, y: -100, d: 0.1 },
	{ x: 70, y: -95, d: 0.4 },
	{ x: 100, y: -100, d: 0.2 }
]

export default function BalanceTopUp() {
	const dispatch = useDispatch()
	const amount = useSelector((s: RootState) => s.balance.lastTopUp)

	const [showText, setShowText] = useState(false)
	const textRef = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		if (amount === null) return

		setShowText(true)
		const t = setTimeout(() => {
			dispatch(clearLastTopUp())
		}, 1500)

		return () => clearTimeout(t)
	}, [amount, dispatch])

	const handleAnimationEnd = () => setShowText(false)

	if (amount === null && !showText) return null

	return (
		<div className='absolute top-10 left-2 w-28 z-30'>
			<div className='flex justify-center'>
				<div className='relative w-16 h-16'>
					{COINS.map(({ x, y, d }, i) => (
						<div
							key={i}
							className='coin coin--animated'
							style={
								{
									'--coin-to-x': `calc(${x}px + 24px)`,
									'--coin-to-y': `${y}px`,
									'--coin-delay': `${d}s`
								} as CSSProperties
							}
						/>
					))}
				</div>
			</div>

			{showText && (
				<div
					ref={textRef}
					onAnimationEnd={handleAnimationEnd}
					className='absolute w-fit top-0 rounded-xl bg-orange px-5 py-3
                     text-white font-bold text-xl select-none
                     animate-fadeDown'
				>
					+{amount}
				</div>
			)}
		</div>
	)
}
