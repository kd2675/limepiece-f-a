import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type signUpReducerType = {
	emailCheckYn: 'y' | 'n'
	nickCheckYn: 'y' | 'n'
}

const initState: signUpReducerType = {
	emailCheckYn: 'n',
	nickCheckYn: 'n',
}

const signUpReducer = createSlice({
	name: 'signUp',
	initialState: initState,
	reducers: {
		setEmailCheckYn: (state, action: PayloadAction<'y' | 'n'>) => {
			state.emailCheckYn = action.payload
		},
		setNickCheckYn: (state, action: PayloadAction<'y' | 'n'>) => {
			state.nickCheckYn = action.payload
		},
	},
})

const { actions, reducer: signUp } = signUpReducer

export const signUpActions = actions
export default signUp
