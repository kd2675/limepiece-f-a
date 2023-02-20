import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import {InsSignUpParamType, LoginParamType, TokenType} from '@api/auth'

export type UserInfoType = {
	userId: number
	userEmail: string
	userName: string
	userPhone: string
	userNick: string
	userIp: string
	userBlock: string
	userAuthRole: []
}

export type AuthReducerType = {
	isToken: string | null
	userInfo: UserInfoType | null
}

const initState: AuthReducerType = {
	isToken: null,
	userInfo: null
}

const authReducer = createSlice({
	name: 'auth',
	initialState: initState,
	reducers: {
		setIsToken: (state, action: PayloadAction<string>) => {
			state.isToken = action.payload
		},
		setUserInfo: (state, action: PayloadAction<UserInfoType>) => {
			state.userInfo = action.payload
		},
		signUp: (state, action: PayloadAction<InsSignUpParamType>) => {
			console.log('signUp')
		},
		login: (state, action: PayloadAction<LoginParamType>) => {
			console.log('login')
		},
		loginSuccess: (state, action: PayloadAction<TokenType>) => {
			console.log('loginSuccess')
		},
		loginFail: () => {
			console.log('loginFail')
		},
		logout: () => {
			console.log('logout');
		},
		tokenRefresh: () => {

		},
	},
})

const { actions, reducer: auth } = authReducer

export const authActions = actions
export default auth
