import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { delFeed, DelFeedType, insFeed, insFeedLike, InsFeedType } from 'api/feed'
import { alertActions } from '@redux/reducers/alert'
import { insFeedComment, InsFeedCommentParamType } from '@api/detail'
import { useInsFeedQuery } from '@query/feed/mutate'

export const useInsCommentQuery = () => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	return useMutation(
		async (data: InsFeedCommentParamType) => {
			await insFeedComment(data)
		},
		{
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: ['selFeedComment'] })
			},
			onError: (error: any, variables, context) => {
				if (error.response.status == 401) {
					dispatch(alertActions.addAlert({ msg: '로그인이 필요합니다.' }))
				}
				dispatch(alertActions.addAlert({ msg: '서버 응답 실패' }))
			},
		}
	)
}
