export async function httpRequest<T>(
	url: string,
	init?: RequestInit & { revalidate?: number }
): Promise<T> {
	const { revalidate, ...fetchInit } = init ?? {}
	const res = await fetch(url, {
		...fetchInit,
		next: revalidate ? { revalidate } : undefined
	})

	if (!res.ok) {
		const text = await res.text().catch(() => '')
		throw new Error(text || res.statusText)
	}

	return res.json() as Promise<T>
}
