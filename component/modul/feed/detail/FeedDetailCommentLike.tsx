import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import { useQueryClient } from '@tanstack/react-query'
import { RootState } from '@redux/store/store'
import { motion } from 'framer-motion'
import { UserType } from '@api/feed'

type PropsType = {
	// feedId: number
	// feedCommentLikeEntityList: FeedCommentLikeType[]
	// userEntity: UserType
}

const FeedDetailCommentLike = (props: PropsType) => {
	// let router = useRouter()
	// let dispatch = useDispatch()
	// const queryClient = useQueryClient()
	//
	// const userId = useSelector((state: RootState) => state.auth.userInfo?.userId)
	// const [likeCnt, setLikeCnt] = useState<number>(props.feedCommentLikeEntityList.length)
	// let [likeSig, setLikeSig] = useState<'y' | 'n'>('n')
	//
	// useEffect(() => {
	// 	setLikeSig(
	// 		props.feedCommentLikeEntityList.filter((v) => {
	// 			return v.userEntity.userId === props.userEntity.userId
	// 		}).length > 0
	// 			? 'y'
	// 			: 'n'
	// 	)
	// }, [userId])
	//
	// const likeOnClick = async () => {
	// 	await new Promise(() => {
	// 		if (likeSig == 'y') {
	// 			setLikeCnt((v) => v - 1)
	// 			setLikeSig('n')
	// 		} else {
	// 			setLikeCnt((v) => v + 1)
	// 			setLikeSig('y')
	// 		}
	// 		// dispatch(mainActions.insFeedLike(props.feedCommentId))
	// 	})
	// 	queryClient.invalidateQueries({ queryKey: ['feedDetail'] })
	// }
	//
	// return (
	// 	<>
	// 		<motion.div className="py-4" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} transition={{ type: 'spring', stiffness: 400, damping: 17 }}>
	// 			<div className="mt-2 flex items-center">
	// 				<a className="inline-flex items-center py-2 mr-3" href="#">
	// 					<span className="mr-2">
	// 						<svg className="fill-rose-600" style={{ width: '22px', height: '22px' }} viewBox="0 0 24 24">
	// 							<path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"></path>
	// 						</svg>
	// 					</span>
	// 					<span className="text-base font-bold">{props.feedCommentLikeEntityList.length}</span>
	// 				</a>
	// 				{/*<button className="py-2 px-4 font-medium hover:bg-slate-50 rounded-lg transition">Repply</button>*/}
	// 			</div>
	// 		</motion.div>
	// 	</>
	// )
}

export default FeedDetailCommentLike
