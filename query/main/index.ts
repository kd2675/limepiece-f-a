import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import {selMainList, selPostPicture} from "@api/main";

export const useMainInfiniteQuery = (cateSlct: number) => {
	return useInfiniteQuery(
		['mainList', cateSlct],
		async ({ pageParam = 0 }) => {
			const res = await selMainList({ pageNo: pageParam, cateSlct: cateSlct, pagePerCnt: 10 })
			console.log("postSelres : ", res);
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
			// refetchOnMount: false,

		}
	)
}

export const useMainCardQuery = (postId: number) => {
	return useQuery(
		['mainCard', postId],
		async () => {
			const res = await selPostPicture({ postId: postId })
			return res.data;
		},
		{
			refetchOnWindowFocus: false,
		}
	)
}
