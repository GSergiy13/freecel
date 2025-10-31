export function isActiveLink(pathname: string, href: string): boolean {
	const pathParts = pathname.split('/').filter(Boolean)
	
	if (href === '/' || href === '') {
		return pathParts.length === 0 || (pathParts.length === 1 && pathParts[0].length === 2)
	}
	
	const langOffset = pathParts[0]?.length === 2 ? 1 : 0
	const activePath = pathParts.slice(langOffset).join('/')
	
	return activePath.startsWith(href.replace(/^\//, ''))
}