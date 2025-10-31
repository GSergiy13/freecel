import { useEffect, useState } from 'react'

interface TocEntry {
	id: string
	text: string
	html: string
}

export function useTableOfContents(htmlContent: string | null) {
	const [toc, setToc] = useState<TocEntry[]>([])
	const [cleanHtml, setCleanHtml] = useState('')
	
	useEffect(() => {
		if (!htmlContent) return
		
		const parser = new DOMParser()
		const doc = parser.parseFromString(htmlContent, 'text/html')
		
		// DEL FIRST IMAGE
		const firstImg = doc.querySelector('img');
		if (firstImg) firstImg.remove();
		
		const headings = [...doc.querySelectorAll('h2')]
		const entries: TocEntry[] = []
		
		headings.forEach((el, index) => {
			const text = el.textContent || `section-${index}`
			const id = text
				.toLowerCase()
				.trim()
				.replace(/[^\w\s-]/g, '')
				.replace(/\s+/g, '-')
			el.setAttribute('id', id)
			entries.push({ id, text, html: el.outerHTML })
		})
		
		setToc(entries)
		setCleanHtml(doc.body.innerHTML)
	}, [htmlContent])
	
	return { toc, cleanHtml }
}
