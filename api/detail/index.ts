import axios, { BaseResponseType } from '@api/index'
import { FeedType, SelCommentListType, UserType } from 'api/feed'

export const selFeedDetail = async ({ feedId }: { feedId: number }) => {
	return await axios.get<BaseResponseType<FeedType>>(`/api/limepiece/feed/selFeedDetail/${feedId}`)
}

export const selFeedComment = async ({ feedId, pageNo, pagePerCnt }: SelCommentListType) => {
	return await axios.get<FeedCommentType[]>(`/api/limepiece/feed/selFeedComment/${feedId}?pageNo=${pageNo}&pagePerCnt=${pagePerCnt}`)
}

export const insFeedComment = async (data: InsFeedCommentParamType) => {
	return await axios.post<void>(`/api/limepiece/feed/ctf/insFeedComment`, data)
}

export type InsFeedCommentParamType = {
	feedCommentContent: String
	feedId: number
}

export type FeedCommentType = {
	feedCommentId: number
	feedCommentContent: string
	createDate: string
	updateDate: string
	userDTO: UserType
}
