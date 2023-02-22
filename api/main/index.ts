import axios from '@api/index'
import { PostInsRegisterSchemaType } from '@schema/postIns'

export const selMainList = async ({ pageNo, cateSlct, pagePerCnt }: SelMainListType) => {
	return await axios.get<PostType[]>(`/api/post/selPostList?pageNo=${pageNo}&cateSlct=${cateSlct}&pagePerCnt=${pagePerCnt}`)
}

export const selPostPicture = async ({ postId }: { postId: number }) => {
	return await axios.get(`/api/post/selPostPicture?postId=${postId}`)
}

export const insPost = async (data: InsPostType) => {
	return await axios.post('/api/post/ctf/insPost', data)
}

export const delPost = async (data: DelPostType) => {
	return await axios.post('/api/post/ctf/delPost', data)
}

export const selPostLikeCnt = async (postId:number) => {
	return await axios.get<number>(`/api/post/selPostLikeCnt?postId=${postId}`)
}

export const selIsInsPostLike = async (postId:number) => {
	return await axios.get<string>(`/api/post/selIsInsPostLike?postId=${postId}`)
}

export const insPostLike = async (data: {postId:number}) => {
	return await axios.post('/api/post/ctf/insPostLike', data)
}

export type PostType = {
	postId: number
	postTitle: string
	postContent: string
	postShort: string
	postDate: string
	categoryPostEntity: CategoryPostType
	userEntity: UserType
	postPictureEntityList: PostPictureType[]
	postCommentEntityListCnt: number
	postLikeEntityListCnt: number
}

export type CategoryPostType = {
	categoryPostId: number
	categoryPostContent: string
	categoryPostLogin: string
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

export type PostCommentType = {
	postCommentId: number
	postCommentContent: string
	postCommentDate: string
	userEntity: UserType
	postCommentLikeEntityList: PostCommentLikeType[]
}

export type PostCommentLikeType = {
	postCommentLikeId: number
	userEntity: UserType
}

export type PostLikeType = {
	postLikeId: number
	userEntity: UserType
}

export type SelMainListType = {
	pageNo: number
	cateSlct: number
	pagePerCnt: number
}

export type InsPostType = PostInsRegisterSchemaType

export type DelPostType = {
	postId: number
}
