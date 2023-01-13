import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import {selMainList} from "@api/main";

export const useMainInfiniteQuery = (cateSlct: number) => {
	return useInfiniteQuery(
		['mainList', cateSlct],
		async ({ pageParam = 1 }) => {
			const res = await selMainList({ pageNo: pageParam, cateSlct: cateSlct, pagePerCnt: 10 })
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
		}
	)
}
