import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type MainReducerType = {
	select: number
	isLeftSidebar: 'y' | 'n'
}

const initState: MainReducerType = {
	select: 1,
	isLeftSidebar: 'n',
}

const mainReducer = createSlice({
	name: 'main',
	initialState: initState,
	reducers: {
		setSelect: (state, action: PayloadAction<number>) => {
			state.select = action.payload
		},
		isLeftSidebar: (state) => {
			if (state.isLeftSidebar === 'n') {
				state.isLeftSidebar = 'y'
			} else {
				state.isLeftSidebar = 'n'
			}
		},
		insPostLike: (state, action: PayloadAction<number>) => {},
	},
})

const { actions, reducer: main } = mainReducer

export const mainActions = actions
export default main
