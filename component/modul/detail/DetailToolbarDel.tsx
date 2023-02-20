import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/router'
import { mainActions } from '@redux/reducers/main'
import { RootState } from '@redux/store/store'
import { useQueryClient } from '@tanstack/react-query'

type PropsType = {
	postId: number
	userId: number
}
const DetailToolbarDel = (props: PropsType) => {
	const dispatch = useDispatch()
	const router = useRouter()
	const queryClient = useQueryClient()

	const userId = useSelector((state: RootState) => state.auth.userInfo?.userId)

	const delBtnOnClick = async () => {
		await new Promise(() => {
			dispatch(mainActions.delPost({ postId: props.postId }))
		}).then(() => {
			queryClient.invalidateQueries({ queryKey: ['mainList'] })
		})
	}

	return (
		<>
			{userId == props.userId && (
				<button title="Delete" className="text-gray-700 px-2 py-1 border border-gray-300 rounded-lg shadow hover:bg-gray-200 transition duration-100" onClick={delBtnOnClick}>
					<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
						></path>
					</svg>
				</button>
			)}
		</>
	)
}

export default DetailToolbarDel
