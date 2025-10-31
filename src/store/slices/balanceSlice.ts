import { PayloadAction, createSlice } from '@reduxjs/toolkit'

interface BalanceState {
	lastTopUp: number | null
}

const initialState: BalanceState = {
	lastTopUp: null
}

const balanceSlice = createSlice({
	name: 'balance',
	initialState,
	reducers: {
		setLastTopUp(state, action: PayloadAction<number | null>) {
			state.lastTopUp = action.payload
		},
		clearLastTopUp(state) {
			state.lastTopUp = null
		}
	}
})

export const { setLastTopUp, clearLastTopUp } = balanceSlice.actions
export default balanceSlice.reducer
