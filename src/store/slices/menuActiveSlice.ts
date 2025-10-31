import { PayloadAction, createSlice } from '@reduxjs/toolkit'

interface BalanceState {
	menuActive: boolean
}

const initialState: BalanceState = {
	menuActive: false
}

const menuActiveSlice = createSlice({
	name: 'menuActive',
	initialState,
	reducers: {
		toggleMenuActive(state, action: PayloadAction<boolean>) {
			state.menuActive = action.payload
		}
	}
})

export const { toggleMenuActive } = menuActiveSlice.actions
export default menuActiveSlice.reducer
