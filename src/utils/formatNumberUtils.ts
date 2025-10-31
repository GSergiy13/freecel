export const formatNumber = (value: unknown, locale = 'uk-UA', fallback = '0'): string => {
	const num = Number(value)
	return Number.isFinite(num) ? num.toLocaleString(locale) : fallback
}
