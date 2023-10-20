import axios, { BaseResponseType } from '@api/index'
import { FeedInsRegisterSchemaType } from '@schema/feedIns'
import { FeedUpdRegisterSchemaType } from '@schema/feedUpd'

export const selFeedList = async ({ cateSlct, pageNo, pagePerCnt }: SelFeedListParamType) => {
	return await axios.get<BaseResponseType<FeedType[]>>(`/api/limepiece/feed/selFeedList/${cateSlct}?pageNo=${pageNo}&pagePerCnt=${pagePerCnt}`)
}

export const selFeedPicture = async ({ feedId }: { feedId: number }) => {
	return await axios.get(`/api/limepiece/feed/selFeedPicture?feedId=${feedId}`)
}

export const selFeedLikeCnt = async (feedId: number) => {
	return await axios.get<BaseResponseType<number>>(`/api/limepiece/feed/selFeedLikeCnt?feedId=${feedId}`)
}

export const selFeedCommentCnt = async (feedId: number) => {
	return await axios.get<number>(`/api/limepiece/feed/selFeedCommentCnt?feedId=${feedId}`)
}

export const selIsInsFeedLike = async (feedId: number) => {
	return await axios.get<BaseResponseType<string>>(`/api/limepiece/feed/ctf/selIsInsFeedLike?feedId=${feedId}`)
}

export const insFeed = async (data: InsFeedType) => {
	return await axios.post('/api/limepiece/feed/ctf/insFeed', data)
}

export const insFeedLike = async (data: { feedId: number }) => {
	return await axios.post('/api/limepiece/feed/ctf/insFeedLike', data)
}

export const updFeed = async (data: UpdFeedType) => {
	return await axios.post<void>(`/api/limepiece/feed/ctf/updFeed`, data)
}

export const delFeed = async (data: DelFeedType) => {
	return await axios.post('/api/limepiece/feed/ctf/delFeed', data)
}

export type FeedType = {
	feedId: number
	feedTitle: string
	feedContent: string
	feedShort: string
	createDate: string
	updateDate: string
	userDTO: UserType
	categoryFeedDTOList: CategoryFeedType[]
	feedPictureDTOList: FeedPictureType[]
}

export type CategoryFeedType = {
	categoryFeedId: number
	feedId: number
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

export type FeedPictureType = {
	feedPictureId: number
	feedPictureContent: string
}

export type SelFeedListParamType = {
	cateSlct: number
	pageNo: number
	pagePerCnt: number
}

export type SelCommentListType = {
	feedId: number
	pageNo: number
	pagePerCnt: number
}

export type InsFeedType = FeedInsRegisterSchemaType

export type UpdFeedType = FeedUpdRegisterSchemaType

export type DelFeedType = {
	feedId: number
}
