'use client'

import { useEffect } from 'react'

export default function Ads() {
	useEffect(() => {
		if (typeof window !== 'undefined') {
			if (!window.adsbygoogle) {
				window.adsbygoogle = []
			}

			// window.adsbygoogle.push({});

			const adElements = document.querySelectorAll('.adsbygoogle')
			if (adElements.length === 0) {
				window.adsbygoogle.push({})
			}
		}
	}, [])

	return (
		<ins
			className='adsbygoogle'
			style={{ display: 'block', width: '100%', height: '100%' }}
			data-ad-client='ca-pub-7695060641971151'
			data-ad-slot='1830017644'
			data-ad-format='auto'
		></ins>
	)
}
