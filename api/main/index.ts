import axios from '@api/index'
import { SignUpRegisterSchemaType } from '@schema/signUp'

export const selMainList = async ({ pageNo, cateSlct, pagePerCnt }: SelMainListType) => {
	return await axios.get(`/api/post/selPostList?pageNo=${pageNo}&cateSlct=${cateSlct}&pagePerCnt=${pagePerCnt}`)
}

export type SelMainListType = {
	pageNo: number
	cateSlct: number
	pagePerCnt: number
}
