'use client'

import { useCallback, useEffect, useState } from 'react'

import { ShopService } from '@/services/ShopService'
import type { Paginated, Product } from '@/types/shop.types'

export function useShop(locale = 'en', tab = 'catalog') {
	const [catalog, setCatalog] = useState<Paginated<Product> | null>(null)
	const [purchased, setPurchased] = useState<Paginated<Product> | null>(null)
	const [loadingCatalog, setLC] = useState(true)
	const [loadingPurchased, setLP] = useState(true)
	

	const fetchCatalog = useCallback(async () => {
		setLC(true)
		try {
			const data = await ShopService.getCatalog(locale)
			setCatalog(data)
		} catch (e) {
			console.error(`Помилка отримання каталогу: ${String(e)}`)
			setCatalog(null)
		} finally {
			setLC(false)
		}
	}, [locale])

	const fetchPurchased = useCallback(async () => {
		setLP(true)
		try {
			const data = await ShopService.getPurchased()
			setPurchased(data)
		} catch (e) {
			console.error(`Помилка отримання купленого: ${String(e)}`)
			setPurchased(null)
		} finally {
			setLP(false)
		}
	}, [])

	useEffect(() => {
		fetchCatalog()
	}, [fetchCatalog, tab])
	useEffect(() => {
		fetchPurchased()
	}, [fetchPurchased, tab])

	return {
		catalog,
		purchased,
		loadingCatalog,
		loadingPurchased,
		refetchCatalog: fetchCatalog,
		refetchPurchased: fetchPurchased
	}
}
