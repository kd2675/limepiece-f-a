import axios from '@api/index'
import { LoginRegisterSchemaType } from '@schema/login'

export const loginV1 = async (data: LoginParamType) => {
	return await axios.post<TokenType>('/api/auth/login', data)
}

export type LoginParamType = LoginRegisterSchemaType

export type TokenType = {
	accessToken: string
	refreshToken: string
}
