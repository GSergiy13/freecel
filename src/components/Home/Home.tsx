import React from 'react'

import Body from '@/components/Home/Body/Body'
import Hero from '@/components/Home/Hero/Hero'

import { Locale } from '@/app/[locale]/types'

export default async function Home({ locale }: { locale: Locale }) {
	return (
		<div>
			<Hero locale={locale} />
			<Body locale={locale} />
		</div>
	)
}
