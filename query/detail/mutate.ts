import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { delPost, DelPostType, insPost, insPostLike, InsPostType } from '@api/main'
import { alertActions } from '@redux/reducers/alert'
import { insPostComment, InsPostCommentParamType } from '@api/detail'
import {useInsPostQuery} from "@query/main/mutate";

export const useInsCommentQuery = () => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	return useMutation(
		async (data: InsPostCommentParamType) => {
			await insPostComment(data)
		},
		{
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: ['postDetail'] })
			},
			onError: (error) => {
				dispatch(alertActions.addAlert({ msg: '서버 응답 실패' }))
			},
		}
	)
}
