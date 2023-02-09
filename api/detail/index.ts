import axios from '@api/index'
import { PostType } from '@api/main'

export const selPostDetail = async ({ postId }: { postId: number }) => {
	return await axios.get<PostType>(`/api/post/selPostDetail/${postId}`)
}

export const insPostComment = async (data: InsPostCommentParamType) => {
	return await axios.post(`/api/post/ctf/insPostComment`, data)
}

export type InsPostCommentParamType = {
	postCommentContent: String
	postId: number
}
