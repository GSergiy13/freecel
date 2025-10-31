import { httpRequest } from './httpRequest'
import { Paginated, Product } from '@/types/shop.types'

export interface UserDataItem {
	key: string
	value: number
}

export interface PurchaseResponse {
	message: string
	userData: UserDataItem[]
}

export class ShopService {
	private constructor() {}

	static getCatalog(lang: string, page = 1, search = '', limit: number | '' = '') {
		const url = `/api/shop/get-products?page=${page}&lang=${lang}&limit=${limit}&search=${search}`
		return httpRequest<Paginated<Product>>(url)
	}

	static getPurchased(page = 1) {
		const url = `/api/shop/get-purchased-products?page=${page}`
		return httpRequest<Paginated<Product>>(url)
	}

	static buy(productID: number) {
		const url = `/api/shop/buy-product`
		return httpRequest<PurchaseResponse>(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ productID })
		})
	}
}
