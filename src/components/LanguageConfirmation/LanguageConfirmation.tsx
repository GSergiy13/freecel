'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {useSelector} from "react-redux";
import type {RootState} from "@/store";

type Locale = 'en' | 'uk' | 'de' | 'es' | 'fr' | 'it' | 'pt' | 'ru' | 'ar'

export default function LanguageConfirmation({ locale, code }: { locale: Locale; code: string }) {
	const [isOpen, setIsOpen] = useState<boolean>(true)

	const {menuActive} = useSelector((state: RootState) => state.menuActive);
	
	const pathname = usePathname()
	const t = useTranslations('LangSwitcher')
	const isDiffLocale = (locale && code && !menuActive) && locale !== code
	const isPrivacyPolicyAppPage = pathname === '/privacy-policy-app'

	return (
		<>
			{isOpen && isDiffLocale && !isPrivacyPolicyAppPage && (
				<div className='relative z-[1] bg-[#212D47] py-2.5' id="LanguageConfirmation">
					<div className='container'>
						<div className='flex items-center justify-between gap-2.5 max-mdb:flex-col max-mdb:text-center'>
							<p>{t('txt')}</p>

							<div className='flex items-center gap-2'>
								<Link
									href={`/${code}${locale === 'en' ? '/' : ''}${
										locale === 'en' ? pathname?.slice(1) : pathname?.slice(3)
									}`}
									className='btn bg-blue-gradient shadow-btn-shadow hover:shadow-btn-shadow-2'
								>
									{t('yes')}
								</Link>
								<button
									className='btn bg-white text-black shadow-btn-shadow hover:shadow-btn-shadow-3'
									onClick={() => setIsOpen(false)}
								>
									{t('no')}
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	)
}
