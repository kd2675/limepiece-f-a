import axios from '@api/index'
import { PostInsRegisterSchemaType } from '@schema/postIns'

export const selMainList = async ({ pageNo, cateSlct, pagePerCnt }: SelMainListType) => {
	return await axios.get(`/api/post/selPostList?pageNo=${pageNo}&cateSlct=${cateSlct}&pagePerCnt=${pagePerCnt}`)
}

export const selPostPicture = async ({ postId }: { postId: number }) => {
	return await axios.get(`/api/post/selPostPicture?postId=${postId}`)
}

export const insPost = async (data: insPostType) => {
	return await axios.post('/api/post/ctf/insPost', data)
}

export type PostType = {
	postId: number
	postTitle: string
	postContent: string
	postShort:string
	postDate: string
	categoryPost: CategoryPostType
	user: UserType
	postPicture: PostPicture[]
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

export type PostPicture = {
	postPictureId:number
	postPictureContent:string
}

export type SelMainListType = {
	pageNo: number
	cateSlct: number
	pagePerCnt: number
}

export type insPostType = PostInsRegisterSchemaType
