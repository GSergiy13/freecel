// export const isUrl = (value: unknown): value is string =>
// 	typeof value === 'string' && /^https?:\/\//i.test(value)

export const getImageSrc = (image: string | undefined, fallback = '/store/user.webp'): string => {
	return  image && !image.includes("emptyImage") ? image : fallback
}
