import { configureStore } from '@reduxjs/toolkit'

import balanceReducer from './slices/balanceSlice'
import userReducer from './slices/userSlice'
import menuActiveSlice from "@/store/slices/menuActiveSlice";

export const store = configureStore({
	reducer: {
		user: userReducer,
		balance: balanceReducer,
		menuActive: menuActiveSlice
	}
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
