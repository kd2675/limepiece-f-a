import {useInfiniteQuery, useQuery} from '@tanstack/react-query'
import {selPostComment, selPostDetail} from "@api/detail";


export const usePostDetailQuery = (postId: number) => {
	return useQuery(
		['postDetail', postId],
		async () => {
			const res = await selPostDetail({ postId: postId })
			return res.data
		},
		{
			refetchOnWindowFocus: false,
		}
	)
}

export const usePostCommentInfinityQuery = (postId:number) => {
	return useInfiniteQuery(
		['selPostComment', postId],
		async ({ pageParam = 0 }) => {
			const res = await selPostComment({ postId: postId, pageNo: pageParam, pagePerCnt: 10 })
			console.log('selPostComment : ', res)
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
			enabled: !(postId === undefined || postId === null),
			refetchOnWindowFocus: false,
			refetchOnMount: true,
		}
	)
}