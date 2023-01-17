import axios from '@api/index'
import { SignUpRegisterSchemaType } from '@schema/signUp'
import {PostInsRegisterSchemaType} from "@schema/postIns";

export const selMainList = async ({ pageNo, cateSlct, pagePerCnt }: SelMainListType) => {
	return await axios.get(`/api/post/selPostList?pageNo=${pageNo}&cateSlct=${cateSlct}&pagePerCnt=${pagePerCnt}`)
}

export const insPost = async (data: insPostType) => {
	return await axios.post('/api/post/ins'+data)
}

export type SelMainListType = {
	pageNo: number
	cateSlct: number
	pagePerCnt: number
}

export type insPostType = PostInsRegisterSchemaType;
