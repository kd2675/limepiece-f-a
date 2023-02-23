import React from 'react'
import { useInsPostLike } from '@query/main/mutate'
import { usePostCommentCnt } from '@query/main'

type PropsType = {
	postId: number
}
const MainCardCommentCnt = (props: PropsType) => {
	const selPostCommentCnt = usePostCommentCnt(props.postId)

	return (
		<>
			{selPostCommentCnt.data || selPostCommentCnt.data == 0 ? (
				<div className="flex cursor-pointer items-center transition hover:text-slate-600">
					<svg xmlns="http://www.w3.org/2000/svg" className="mr-1.5 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
						<path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
					</svg>
					<span>{selPostCommentCnt.data}</span>
				</div>
			) : null}
		</>
	)
}

export default MainCardCommentCnt
