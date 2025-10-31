interface AdsbygoogleItem {
	client?: string
	slot?: string
}

declare global {
	interface Window {
		adsbygoogle: AdsbygoogleItem[]
	}
}

export {}
