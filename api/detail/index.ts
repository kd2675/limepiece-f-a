import axios from '@api/index'
import {PostType, SelCommentListType, UserType} from '@api/post'

export const selPostDetail = async ({ postId }: { postId: number }) => {
	return await axios.get<PostType>(`/api/post/selPostDetail/${postId}`)
}

export const selPostComment = async ({ postId, pageNo, pagePerCnt }: SelCommentListType) => {
	return await axios.get<PostCommentType[]>(`/api/post/selPostComment/${postId}?pageNo=${pageNo}&pagePerCnt=${pagePerCnt}`);
}

export const insPostComment = async (data: InsPostCommentParamType) => {
	return await axios.post<void>(`/api/post/ctf/insPostComment`, data)
}

export type InsPostCommentParamType = {
	postCommentContent: String
	postId: number
}

export type PostCommentType = {
	postCommentId: number
	postCommentContent: string
	createDate: string
	updateDate: string
	userEntity: UserType
}