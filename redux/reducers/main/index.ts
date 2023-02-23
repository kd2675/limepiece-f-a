import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { DelPostType, InsPostType } from '@api/main'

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
		isLeftSidebar: (state, action: PayloadAction<'y' | 'n' | 'r'>) => {
			if (action.payload == 'y') {
				state.isLeftSidebar = 'y'
			} else if (action.payload == 'n') {
				state.isLeftSidebar = 'n'
			} else if (action.payload == 'r') {
				if (state.isLeftSidebar === 'n') {
					state.isLeftSidebar = 'y'
				} else {
					state.isLeftSidebar = 'n'
				}
			}
		},
		// insPost: (state, action: PayloadAction<InsPostType>) => {},
		// delPost: (state, action: PayloadAction<DelPostType>) => {},
		// insPostLike: (state, action: PayloadAction<number>) => {},

	},
})

const { actions, reducer: main } = mainReducer

export const mainActions = actions
export default main
