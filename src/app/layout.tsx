import React from 'react'
import { isShowADS } from '@/constants/ads.constan'
import { getLocale } from 'next-intl/server';
import localFont from "next/font/local"
import './globals.css'

const SFPro = localFont({
	src: [
		{ path: "../../public/fonts/SFProDisplay-Thin.woff2", weight: "100", style: "normal" },
		{ path: "../../public/fonts/SFProDisplay-ThinItalic.woff2", weight: "100", style: "italic" },
		{ path: "../../public/fonts/SFProDisplay-Ultralight.woff2", weight: "200", style: "normal" },
		{ path: "../../public/fonts/SFProDisplay-UltralightItalic.woff2", weight: "200", style: "italic" },
		{ path: "../../public/fonts/SFProDisplay-Light.woff2", weight: "300", style: "normal" },
		{ path: "../../public/fonts/SFProDisplay-LightItalic.woff2", weight: "300", style: "italic" },
		{ path: "../../public/fonts/SFProDisplay-Regular.woff2", weight: "400", style: "normal" },
		{ path: "../../public/fonts/SFProDisplay-RegularItalic.woff2", weight: "400", style: "italic" },
		{ path: "../../public/fonts/SFProDisplay-Medium.woff2", weight: "500", style: "normal" },
		{ path: "../../public/fonts/SFProDisplay-MediumItalic.woff2", weight: "500", style: "italic" },
		{ path: "../../public/fonts/SFProDisplay-Semibold.woff2", weight: "600", style: "normal" },
		{ path: "../../public/fonts/SFProDisplay-SemiboldItalic.woff2", weight: "600", style: "italic" },
		{ path: "../../public/fonts/SFProDisplay-Bold.woff2", weight: "700", style: "normal" },
		{ path: "../../public/fonts/SFProDisplay-BoldItalic.woff2", weight: "700", style: "italic" },
		{ path: "../../public/fonts/SFProDisplay-Heavy.woff2", weight: "800", style: "normal" },
		{ path: "../../public/fonts/SFProDisplay-HeavyItalic.woff2", weight: "800", style: "italic" },
		{ path: "../../public/fonts/SFProDisplay-Black.woff2", weight: "900", style: "normal" },
		{ path: "../../public/fonts/SFProDisplay-BlackItalic.woff2", weight: "900", style: "italic" },
	],
	variable: "--font-sfpro",
	display: "swap",
})

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	const locale = await getLocale();
	
	return (
		<html lang={locale}>
		<head>
			{/*<meta name="robots" content="noindex"/>*/}
			{/*<meta name="googlebot" content="noindex"/>*/}
			
			{isShowADS && (
				<>
					<script
						async
						src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7695060641971151'
						crossOrigin='anonymous'
					/>
					<script
						async
						src='https://www.googletagmanager.com/gtag/js?id=G-81KWYQBGB0'
					></script>
					<script
						dangerouslySetInnerHTML={{
							__html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-81KWYQBGB0');
                `
						}}
					/>
				</>
			)}
		</head>
		<body className={SFPro.variable}>{children}</body>
		</html>
	)
}
