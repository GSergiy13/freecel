'use client'

import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'

export default function CookiePolicyClient() { // { host }: { host: string | null }
	const t = useTranslations('Cookie')
	const { locale } = useParams()

	return (
		<section className={locale === 'ar' ? '!text-right' : ''}>
			<div className='container'>
				<div className='py-10 flex flex-col gap-10'>
					<div className='flex flex-col gap-5'>
						<h1 className='text-[42px] text-dark-blue leading-10 font-bold text-center max-md:text-4xl'>
							{t('tlt')}
						</h1>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-1')}</p>
							<p>{t('txt-2')}</p>
							<p>{t('txt-3')}</p>
						</div>
					</div>
					
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-1')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-4')}</p>
							<p>{t('txt-5')}</p>
							<p>{t('txt-6')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-2')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-7')}</p>
							<p>{t('txt-8')}</p>
							<p>{t('txt-9')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h3 className='text-2xl text-dark-blue font-bold max-md:text-xl'>{t('h3-1')}</h3>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-10')}</p>
							<p>{t('txt-11')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h3 className='text-2xl text-dark-blue font-bold max-md:text-xl'>{t('h3-2')}</h3>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-12')}</p>
							<p>{t('txt-13')}</p>
							<p>{t('txt-14')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h3 className='text-2xl text-dark-blue font-bold max-md:text-xl'>{t('h3-3')}</h3>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-15')}</p>
							<p>{t('txt-16')}</p>
							<p>{t('txt-17')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-3')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-18')}</p>
							<p>{t('txt-19')}</p>
							<p>{t('txt-20')}</p>
							<p>{t('txt-21')}</p>
							<p>{t('txt-22')}</p>
							<p>{t('txt-23')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-4')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-24')}</p>
							<p>{t('txt-25')}</p>
							<p>{t('txt-26')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-5')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-27')}</p>
							<p>{t('txt-28')}</p>
							<p>{t('txt-29')}</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
