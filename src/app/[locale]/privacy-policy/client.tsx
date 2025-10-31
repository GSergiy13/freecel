'use client'

import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'

export default function PrivacyPolicyClient() { // { host }: { host: string | null }
	const t = useTranslations('PrivacyPolicy')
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
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-2')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-5')}</p>
							<p>{t('txt-6')}</p>
							<p>{t('txt-7')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h3 className='text-2xl text-dark-blue font-bold max-md:text-xl'>{t('h3-1')}</h3>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-8')}</p>
							
							<ul className="px-5 list-disc">
								<li>{t('li-1')}</li>
								<li>{t('li-2')}</li>
								<li>{t('li-3')}</li>
								<li>{t('li-4')}</li>
								<li>{t('li-5')}</li>
							</ul>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-3')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-9')}</p>
							
							<ul className="px-5 list-disc">
								<li>{t('li-6')}</li>
								<li>{t('li-7')}</li>
								<li>{t('li-8')}</li>
								<li>{t('li-9')}</li>
							</ul>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-4')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-10')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-5')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-11')}</p>
							<p>{t('txt-12')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-6')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-13')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-7')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-14')}</p>
							<p>{t('txt-15')}</p>
							<p>{t('txt-16')}</p>
							<p>{t('txt-17')}</p>
							
							<ul className="px-5 list-disc">
								<li>{t('li-10')}</li>
								<li>{t('li-11')}</li>
								<li>{t('li-12')}</li>
								<li>{t('li-13')}</li>
							</ul>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-8')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-18')}</p>
							
							<ul className="px-5 list-disc">
								<li>{t('li-14')}</li>
								<li>{t('li-15')}</li>
								<li>{t('li-16')}</li>
							</ul>
							
							<p>{t('txt-19')}</p>
							<p>{t('txt-20')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h3 className='text-2xl text-dark-blue font-bold max-md:text-xl'>{t('h3-2')}</h3>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-21')}</p>
							<p>{t('txt-22')}</p>
							
							<ul className="px-5 list-disc">
								<li>{t('li-17')}</li>
								<li>{t('li-18')}</li>
								<li>{t('li-19')}</li>
								<li>{t('li-20')}</li>
								<li>{t('li-21')}</li>
								<li>{t('li-22')}</li>
							</ul>
							
							<p>{t('txt-23')}</p>
							<p>{t('txt-24')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-9')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-25')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-10')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-26')}</p>
							<p>{t('txt-27')}</p>
							<p>{t('txt-28')}</p>
						</div>
					</div>
					
					<div className='flex flex-col gap-5'>
						<h2 className='text-2xl font-bold max-md:text-xl'>{t('h2-11')}</h2>
						
						<div className='flex flex-col gap-4'>
							<p>{t('txt-29')} <a href="mailto:support@edev.app.">support@edev.app.</a> </p>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
