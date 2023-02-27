import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import {selIsInsPostLike, selMainList, selPostCommentCnt, selPostLikeCnt, selPostPicture} from '@api/main'
import {useInsPostQuery} from "@query/main/mutate";


export const useSelMainInfiniteQuery = (cateSlct: number) => {
	return useInfiniteQuery(
		['mainList', cateSlct],
		async ({ pageParam = 0 }) => {
			const res = await selMainList({ cateSlct: cateSlct, pageNo: pageParam, pagePerCnt: 10 })
			console.log('postSelect : ', res)
			return {
				data: [...res.data],
				pageNo: pageParam,
				isLast: res.data.length < 10,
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

export const useSelMainCardQuery = (postId: number) => {
	return useQuery(
		['mainCard', postId],
		async () => {
			const res = await selPostPicture({ postId: postId })
			return res.data
		},
		{
			refetchOnWindowFocus: false,
		}
	)
}

export const useSelMainLikeCntQuery = (postId: number) => {
	return useQuery(
		['selMainLikeCnt', postId],
		async () => {
			const res = await selPostLikeCnt(postId)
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

export const useSelPostCommentCntQuery = (postId: number) => {
	return useQuery(
		['selPostCommentCnt', postId],
		async () => {
			const res = await selPostCommentCnt(postId)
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

export const useSelIsInsPostLikeQuery = (postId: number, userId: number | undefined) => {
	return useQuery(
		['selIsInsPostLike', postId],
		async () => {
			const res = await selIsInsPostLike(postId)
			return res.data
		},
		{
			enabled: !(userId === undefined || userId === null),
			refetchOnWindowFocus: false,
			refetchOnMount: true,
		}
	)
}
