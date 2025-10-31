export interface Product {
	id: number
	image: string
	price: string
	stock: number
	createdAt: string
	updatedAt: string
	name: string
	description: string
}

export interface Paginated<T> {
	total: number
	page: number
	limit: number
	offset: number
	products?: T[]
	data?: T[]
}
