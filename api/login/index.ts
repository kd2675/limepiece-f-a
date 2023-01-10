import axios from "@api/index";
import {LoginRegisterSchemaType} from "@schema/login";

export const LoginV1 = async (data:LoginParamType) => {
    return await axios.post('/api/login', data)
}

export type LoginParamType = LoginRegisterSchemaType;