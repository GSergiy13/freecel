import Home from '@/components/Home/Home'

import { Locale } from '@/app/[locale]/types'

interface HomePageProps {
	params: Promise<{ locale: Locale }>
}

export default async function HomePage({ params }: HomePageProps) {
	const { locale } = await params

	return <Home locale={locale} />
}
