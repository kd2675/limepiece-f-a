import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import {LoginParamType, TokenType} from "@api/login";

export type AuthReducerType = {
	token: string
}

const initState: AuthReducerType = {
	token: '',
}

const authReducer = createSlice({
	name: 'Auth',
	initialState: initState,
	reducers: {
		setToken: (state, action: PayloadAction<string>) => {
			state.token = action.payload
		},
		login: (state, action: PayloadAction<LoginParamType>) => {

		},
		loginSuccess: () => {
			console.log('loginSuccess')
		},
		loginFail: () => {
			console.log('loginFail')
		},

	},
})

const { actions, reducer: auth } = authReducer

export const authActions = actions
export default auth
