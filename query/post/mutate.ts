import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { delPost, DelPostType, insPost, insPostLike, InsPostType, updPost, UpdPostType } from '@api/post'
import { alertActions } from '@redux/reducers/alert'
import { AxiosError } from 'axios'

export const useInsPostQuery = () => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	return useMutation(
		async (data: InsPostType) => {
			const res = await insPost(data)
			return res.data
		},
		{
			onSuccess: async (data) => {
				switch (data) {
					case 1:
						dispatch(alertActions.addAlert({ msg: '게시글이 저장되었습니다.', type: 'suc' }))
						await queryClient.refetchQueries({ queryKey: ['mainList'] })
						router.back()
						break
					case 0:
						dispatch(alertActions.addAlert({ msg: '실패' }))
						break
				}
			},
			onError: (error) => {
				dispatch(alertActions.addAlert({ msg: '서버 응답 실패' }))
			},
		}
	)
}

export const useUpdPostQuery = () => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	return useMutation(
		async (data: UpdPostType) => {
			const res = await updPost(data)
			return res.data
		},
		{
			onSuccess: async (data, variables, context) => {
				await queryClient.refetchQueries({ queryKey: ['mainList'] })
				router.back()
			},
			onError: (error) => {
				dispatch(alertActions.addAlert({ msg: '서버 응답 실패' }))
			},
		}
	)
}

export const useDelPostQuery = () => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	return useMutation(
		async (data: DelPostType) => {
			const res = await delPost(data)
			return res.data
		},
		{
			onSuccess: async (data) => {
				dispatch(alertActions.addAlert({ msg: '게시글이 삭제되었습니다.', type: 'suc' }))
				await queryClient.refetchQueries({ queryKey: ['mainList'] })
				router.back()
			},
			onError: (error) => {
				dispatch(alertActions.addAlert({ msg: '서버 응답 실패' }))
			},
		}
	)
}

export const useInsPostLikeQuery = () => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	return useMutation(
		async (postId: number) => {
			const res = await insPostLike({ postId: postId })
			return res.data
		},
		{
			onSuccess: (data, variables, context) => {
				switch (data) {
					case 1:
						queryClient.invalidateQueries({ queryKey: ['selIsInsPostLike', variables] })
						queryClient.invalidateQueries({ queryKey: ['selMainLikeCnt', variables] })
						break
					case 0:
						dispatch(alertActions.addAlert({ msg: '실패' }))
						break
				}
			},
			onError: (e: any) => {
				if (e.response?.status == 401) {
					dispatch(alertActions.addAlert({ msg: '로그인이 필요합니다', type: 'danger' }))
					return
				}
				dispatch(alertActions.addAlert({ msg: '서버 응답 실패' }))
			},
		}
	)
}
