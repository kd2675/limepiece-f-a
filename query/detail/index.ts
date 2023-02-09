import { useQuery } from '@tanstack/react-query'
import {selPostDetail} from "@api/detail";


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
