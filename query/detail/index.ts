import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { selFeedComment, selFeedDetail } from '@api/detail'

export const useFeedDetailQuery = (feedId: number) => {
	return useQuery(
		['feedDetail', feedId],
		async () => {
			const res = await selFeedDetail({ feedId: feedId })
			return res.data.data
		},
		{
			refetchOnWindowFocus: false,
		}
	)
}

export const useFeedCommentInfinityQuery = (feedId: number) => {
	return useInfiniteQuery(
		['selFeedComment', feedId],
		async ({ pageParam = 0 }) => {
			const res = await selFeedComment({ feedId: feedId, pageNo: pageParam, pagePerCnt: 10 })
			console.log('selFeedComment : ', res)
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
			enabled: !(feedId === undefined || feedId === null),
			refetchOnWindowFocus: false,
			refetchOnMount: true,
		}
	)
}
