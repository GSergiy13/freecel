import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'
import Image from 'next/image'

import { AppProviders } from '@/components/AppProviders'
import Header from '@/components/Header/Header'

import { Link } from '@/i18n/routing'

interface LanguageProps {
	txt: string
	btn: string
}

interface Translations {
	en: LanguageProps
	uk: LanguageProps
	de: LanguageProps
	es: LanguageProps
	fr: LanguageProps
	it: LanguageProps
	pt: LanguageProps
	ru: LanguageProps
	ar: LanguageProps
}

const translations: Translations = {
	en: {
		txt: 'We couldn`t find the page you were looking for',
		btn: 'Go back'
	},
	uk: {
		txt: 'Ми не змогли знайти сторінку, яку ви шукаєте',
		btn: 'Повернутися назад'
	},
	de: {
		txt: 'Wir konnten die Seite, die Sie suchen, nicht finden',
		btn: 'Zurück gehen'
	},
	es: {
		txt: 'No pudimos encontrar la página que estabas buscando',
		btn: 'Volver atrás'
	},
	fr: {
		txt: "Nous n'avons pas pu trouver la page que vous recherchiez",
		btn: 'Retourner'
	},
	it: {
		txt: 'Non siamo riusciti a trovare la pagina che stavi cercando',
		btn: 'Torna indietro'
	},
	pt: {
		txt: 'Não conseguimos encontrar a página que você estava procurando',
		btn: 'Voltar'
	},
	ru: {
		txt: 'Мы не смогли найти страницу, которую вы искали',
		btn: 'Назад'
	},
	ar: {
		txt: 'لم نتمكن من العثور على الصفحة التي كنت تبحث عنها',
		btn: 'الرجوع'
	}
}

export default async function NotFoundPage() {
	const messages = await getMessages()
	const localeRaw = await getLocale()
	const locale = (localeRaw in translations ? localeRaw : 'en') as keyof Translations;

	return (
		<NextIntlClientProvider
			locale={locale}
			messages={messages}
		>
			<AppProviders>
				<div className='relative h-full flex flex-col overflow-hidden bg-bg'>
					<Header />
					<section className='relative z-[2] h-full'>

						<div className='container h-full'>
							<div className='relative flex items-center justify-center h-full'>
								<Image
									src={"/hero/cards.webp"} alt="Cards" width={338} height={437}
									className="absolute z-[-1] -left-[280px] top-10 w-[338px] h-[437px] object-contain pointer-events-none"
								/>
								<Image
									src={"/hero/card-1.webp"} alt="Cards" width={232} height={232}
									className="absolute z-[-1] -right-[172px] top-10 w-[232px] h-[232px] object-contain pointer-events-none"
								/>
								<Image
									src={"/hero/card-2.webp"} alt="Cards" width={665} height={734}
									className="absolute z-[-1] -right-[575px] top-[300px] w-[665px] h-[734px] object-contain pointer-events-none"
								/>
								
								<div className='text-center'>
									<Image
										src='/404.svg'
										alt='404'
										width={368}
										height={180}
										className='h-[180px] max-sm:h-[138px]'
									/>
									<h3 className='pt-[30px] pb-[18px] text-[40px] leading-10 font-bold max-sm:text-[38px]'>
										Oops
									</h3>
									<p className='pb-[30px] max-w-[313px] mx-auto opacity-85 text-xl max-sm:text-base'>
										{translations[locale].txt}
									</p>
									<div className='flex justify-center'>
										<Link
											href='/'
											className='btn'
										>
											{translations[locale].btn}
										</Link>
									</div>
								</div>
							</div>
						</div>
					</section>
				</div>
			</AppProviders>
		</NextIntlClientProvider>
	)
}
