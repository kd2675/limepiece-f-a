import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/router'
import { useQueryClient } from '@tanstack/react-query'
import { RootState } from '@redux/store/store'
import { goFeedUpdRoute } from '@link/index'

type PropsType = {
	feedId: number
	userId: number
}

const FeedDetailToolbarUpd = (props: PropsType) => {
	const dispatch = useDispatch()
	const router = useRouter()
	const queryClient = useQueryClient()

	const goFeedUpdPage = goFeedUpdRoute()

	const userId = useSelector((state: RootState) => state.auth.userInfo?.userId)

	const updBtnOnClick = async () => {
		goFeedUpdPage({ type: 'push', id: props.feedId })
	}

	return (
		<>
			{userId == props.userId && (
				<button title="Mark As Spam" className="rounded-lg border border-gray-300 px-2 py-1 text-gray-700 shadow transition duration-100 hover:bg-gray-200" onClick={updBtnOnClick}>
					<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
						></path>
					</svg>
				</button>
			)}
		</>
	)
}

export default FeedDetailToolbarUpd
