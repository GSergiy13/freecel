import { PayloadAction, createSlice } from '@reduxjs/toolkit'

export interface UserItem {
	key: string
	value: string | number
}

interface UserState {
	data: UserItem[] | null
}

const initialState: UserState = {
	data: null
}

const userSlice = createSlice({
	name: 'user',
	initialState,
	reducers: {
		setUserData(state, action: PayloadAction<UserItem[]>) {
			state.data = action.payload
		},
		clearUserData(state) {
			state.data = null
		},
		updateUserItem(state, action: PayloadAction<{ key: string; value: string | number }>) {
			if (!Array.isArray(state.data)) return

			const index = state.data.findIndex(item => item.key === action.payload.key)
			if (index !== -1) {
				state.data[index].value = action.payload.value
			} else {
				state.data.push({
					key: action.payload.key,
					value: action.payload.value
				})
			}
		},
		updateUserMany: (state, action: PayloadAction<UserItem[]>) => {
			const data = state.data ?? [];
			for (const item of action.payload) {
				const i = data.findIndex((x) => x.key === item.key);
				if (i >= 0) data[i].value = item.value;
				else data.push(item);
			}
			state.data = data;
		},

	}
})

export const { setUserData, clearUserData, updateUserItem, updateUserMany } = userSlice.actions
export default userSlice.reducer
