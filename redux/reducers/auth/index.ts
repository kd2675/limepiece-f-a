import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { LoginParamType, TokenType } from '@api/auth'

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
		login: (state, action: PayloadAction<LoginParamType>) => {
			console.log('login')
		},
		loginSuccess: (state, action: PayloadAction<TokenType>) => {
			console.log('loginSuccess')
		},
		loginFail: () => {
			console.log('loginFail')
		},
		tokenRefresh: () => {

		},
	},
})

const { actions, reducer: auth } = authReducer

export const authActions = actions
export default auth
