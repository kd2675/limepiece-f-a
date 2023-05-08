import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { delFeed, DelFeedType, insFeed, insFeedLike, InsFeedType, updFeed, UpdFeedType } from 'api/feed'
import { alertActions } from '@redux/reducers/alert'
import { AxiosError } from 'axios'

export const useInsFeedQuery = () => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	return useMutation(
		async (data: InsFeedType) => {
			const res = await insFeed(data)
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

export const useUpdFeedQuery = () => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	return useMutation(
		async (data: UpdFeedType) => {
			const res = await updFeed(data)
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

export const useDelFeedQuery = () => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	return useMutation(
		async (data: DelFeedType) => {
			const res = await delFeed(data)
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

export const useInsFeedLikeQuery = () => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	return useMutation(
		async (feedId: number) => {
			const res = await insFeedLike({ feedId: feedId })
			return res.data
		},
		{
			onSuccess: (data, variables, context) => {
				switch (data) {
					case 1:
						queryClient.invalidateQueries({ queryKey: ['selIsInsFeedLike', variables] })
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
