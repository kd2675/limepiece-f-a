import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type MainReducerType = {
	isLeftSidebar: 'y' | 'n'
}

const initState: MainReducerType = {
	isLeftSidebar: 'n',
}

const mainReducer = createSlice({
	name: 'main',
	initialState: initState,
	reducers: {
		isLeftSidebar: (state) => {
			if (state.isLeftSidebar === 'n') {
				state.isLeftSidebar = 'y';
			} else {
				state.isLeftSidebar = 'n';
			}
		},
	},
})

const { actions, reducer: main } = mainReducer

export const mainActions = actions
export default main
