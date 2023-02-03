import axios from '@api/index'
import { LoginRegisterSchemaType } from '@schema/login'
import {SignUpRegisterSchemaType} from "@schema/signUp";


export const loginV1 = async (data: LoginParamType) => {
	return await axios.post<TokenType>('/api/auth/login', data)
}

export const tokenRefreshV1 =  async () => {
	return await axios.post<TokenType>('/api/auth/reissue', {}, {headers:{}})
}

export type LoginParamType = LoginRegisterSchemaType

export type TokenType = {
	accessToken: string
	refreshToken: string
}


export const insSignUp = async (data:insSignUpType) => {
	return await axios.post('/api/auth/signUp/user', data)
}

export const selSignUpEmailCheck = async (userEmail:string) => {
	return await axios.get<number>(`/api/signUp/selEmailCheck?userEmail=${userEmail}`)
}

export const selSignUpNickCheck = async (userNick:string) => {
	return await axios.get<number>(`/api/signUp/selNickCheck?userNick=${userNick}`)
}

export type insSignUpType = SignUpRegisterSchemaType;
