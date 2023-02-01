import axios from "@api/index";
import {SignUpRegisterSchemaType} from "@schema/signUp";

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