'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams, usePathname, useSearchParams } from 'next/navigation'
import {useEffect, useRef, useState} from 'react'

const langs: string[] = ['en', 'uk', 'de', 'es', 'fr', 'it', 'pt', 'ru', 'ar']

export default function Languages() {
	const [isOpen, setIsOpen] = useState<boolean>(false)

	const pathname: string = usePathname()
	const searchParams = useSearchParams()
	const { locale, id } = useParams()
	
	const bodyRef = useRef<HTMLDivElement>(null)
	const current: string = (locale as string | undefined) ?? 'en'
	const isEn: boolean = current === 'en'
	
	const queryString = searchParams.toString()
	const query = queryString ? `?${queryString}` : ''
	
	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (bodyRef.current && !bodyRef.current.contains(e.target as Node)) {
				setIsOpen(false)
			}
		}
		
		document.addEventListener('mousedown', handleClickOutside)
		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [])

	return (
		<>
			{!id && (
				<div className='relative z-10' ref={bodyRef}>
					<button
						onClick={() => setIsOpen(!isOpen)}
						className='flex items-center gap-2'
					>
						<span className='uppercase text-orange'>{locale || 'en'}</span>
						<Image
							src='/icons/chevron-small-down.svg'
							alt='Arrow'
							width={20}
							height={20}
							className={`translations duration-300 ${isOpen ? 'rotate-180' : ''}`}
						/>
					</button>
					
					<ul
						className={`absolute z-60 top-8 right-0 bg-white min-w-20 rounded-lg overflow-hidden transition-all duration-300 ease-in-out
	      ${isOpen ? 'max-h-[400px] pointer-events-auto' : 'max-h-0 pointer-events-none'}`}
					>
						{langs
							.filter(lang => lang !== current)
							.map(lang => (
								<li key={lang}>
									<Link
										href={`/${lang}${isEn ? pathname : pathname?.slice(3)}${query}`}
										className='flex justify-center p-2.5 uppercase'
									>
										{lang}
									</Link>
								</li>
							))}
					</ul>
				</div>
			)}
		</>
	)
}
