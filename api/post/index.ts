import axios from '@api/index'
import { PostInsRegisterSchemaType } from '@schema/postIns'
import { InsPostCommentParamType } from '@api/detail'
import { PostUpdRegisterSchemaType } from '@schema/postUpd'

export const selPostList = async ({ cateSlct, pageNo, pagePerCnt }: SelMainListType) => {
	return await axios.get<PostType[]>(`/api/post/selPostList/${cateSlct}?pageNo=${pageNo}&pagePerCnt=${pagePerCnt}`)
}

export const selPostPicture = async ({ postId }: { postId: number }) => {
	return await axios.get(`/api/post/selPostPicture?postId=${postId}`)
}

export const selPostLikeCnt = async (postId: number) => {
	return await axios.get<number>(`/api/post/selPostLikeCnt?postId=${postId}`)
}

export const selPostCommentCnt = async (postId: number) => {
	return await axios.get<number>(`/api/post/selPostCommentCnt?postId=${postId}`)
}

export const selIsInsPostLike = async (postId: number) => {
	return await axios.get<string>(`/api/post/ctf/selIsInsPostLike?postId=${postId}`)
}

export const insPost = async (data: InsPostType) => {
	return await axios.post('/api/post/ctf/insPost', data)
}

export const insPostLike = async (data: { postId: number }) => {
	return await axios.post('/api/post/ctf/insPostLike', data)
}

export const updPost = async (data: UpdPostType) => {
	return await axios.post<void>(`/api/post/ctf/updPost`, data)
}

export const delPost = async (data: DelPostType) => {
	return await axios.post('/api/post/ctf/delPost', data)
}

export type PostType = {
	postId: number
	postTitle: string
	postContent: string
	postShort: string
	createDate: string
	updateDate: string
	userDTO: UserType
	categoryPostDTOList: CategoryPostType[]
	postPictureDTOList: PostPictureType[]
}

export type CategoryPostType = {
	categoryPostId: number
	postId: number
	categoryId: number
	categoryContent: string
}

export type CategoryType = {
	categoryId: number
	categoryContent: string
	categoryLogin: string
}

export type UserType = {
	userId: number
	userEmail: string
	userName: string
	userPhone: string
	userNick: string
	userIp: string
	userBlock: string
}

export type PostPictureType = {
	postPictureId: number
	postPictureContent: string
}

export type SelMainListType = {
	cateSlct: number
	pageNo: number
	pagePerCnt: number
}

export type SelCommentListType = {
	postId: number
	pageNo: number
	pagePerCnt: number
}

export type InsPostType = PostInsRegisterSchemaType

export type UpdPostType = PostUpdRegisterSchemaType

export type DelPostType = {
	postId: number
}
