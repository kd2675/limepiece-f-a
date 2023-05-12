import { useInfiniteQuery, useQuery, UseQueryResult } from '@tanstack/react-query'
import { selIsInsFeedLike, selFeedList, selFeedCommentCnt, selFeedLikeCnt, selFeedPicture } from 'api/feed'
import { useInsFeedQuery } from '@query/feed/mutate'
import { BaseResponseType } from '@api/index'

export const useSelFeedListInfiniteQuery = (cateSlct: number) => {
	return useInfiniteQuery(
		['mainList', cateSlct],
		async ({ pageParam = 0 }) => {
			const res = await selFeedList({ cateSlct: cateSlct, pageNo: pageParam, pagePerCnt: 10 })
			console.log('feedSelect : ', res)
			return {
				data: [...res.data.data],
				pageNo: pageParam,
				isLast: res.data.data.length < 10,
			}
		},
		{
			getNextPageParam: (lastPage, allPages) => {
				return !lastPage.isLast && lastPage.pageNo + 1
			},
			enabled: !(cateSlct === undefined || cateSlct === null),
			refetchOnWindowFocus: false,
			refetchOnMount: false,
			refetchOnReconnect: false,
			refetchInterval: false,
		}
	)
}

export const useSelMainCardQuery = (feedId: number) => {
	return useQuery(
		['mainCard', feedId],
		async () => {
			const res = await selFeedPicture({ feedId: feedId })
			return res.data
		},
		{
			refetchOnWindowFocus: false,
		}
	)
}

export const useSelFeedLikeCntQuery = (feedId: number) => {
	return useQuery(
		['selMainLikeCnt', feedId],
		async () => {
			const res = await selFeedLikeCnt(feedId)
			return res.data.data
		},
		{
			refetchOnWindowFocus: false,
			refetchOnMount: false,
			refetchOnReconnect: false,
			refetchInterval: 50000,
		}
	)
}

export const useSelFeedCommentCntQuery = (feedId: number) => {
	return useQuery(
		['selFeedCommentCnt', feedId],
		async () => {
			const res = await selFeedCommentCnt(feedId)
			return res.data
		},
		{
			refetchOnWindowFocus: false,
			refetchOnMount: false,
			refetchOnReconnect: false,
			refetchInterval: 50000,
		}
	)
}

export const useSelIsInsFeedLikeQuery = (feedId: number, userId: number | undefined): UseQueryResult<BaseResponseType<string>> => {
	return useQuery(
		['selIsInsFeedLike', feedId],
		async () => {
			const res = await selIsInsFeedLike(feedId)
			return res.data
		},
		{
			enabled: !(userId === undefined || userId === null),
			refetchOnWindowFocus: false,
			refetchOnMount: true,
		}
	)
}
