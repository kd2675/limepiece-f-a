import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import { PostLikeType, UserType } from '@api/main'
import { mainActions } from '@redux/reducers/main'
import { RootState } from '@redux/store/store'
import { useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import {useMainInfiniteQuery, useSelIsInsPostLike, useSelMainLikeCnt} from '../../../query/main'

type PropsType = {
	postId: number
}

const MainCardLikeCnt = (props: PropsType) => {
	let router = useRouter()
	let dispatch = useDispatch()
	const queryClient = useQueryClient()

	const userId = useSelector((state: RootState) => state.auth.userInfo?.userId)
	const { data } = useSelMainLikeCnt(props.postId)
	let [likeSig, setLikeSig] = useState<'y' | 'n'>('n')

		const selIsInsPostLike = useSelIsInsPostLike(props.postId, userId);

	useEffect(() => {

		// setLikeSig(
		// 	props.postLikeEntityList.filter((v) => {
		// 		return v.userEntity.userId === userId
		// 	}).length > 0
		// 		? 'y'
		// 		: 'n'
		// );
	}, [userId])

	// const likeOnClick = async () => {
	// 	await new Promise(() => {
	// 		dispatch(mainActions.insPostLike(props.postId))
	// 		if (likeSig == 'y') {
	// 			setLikeCnt((v) => v - 1)
	// 			setLikeSig('n')
	// 		} else {
	// 			setLikeCnt((v) => v + 1)
	// 			setLikeSig('y')
	// 		}
	// 	})
	// 	queryClient.invalidateQueries({ queryKey: ['mainList'] })
	// }

	return (
		<>
			{data || data == 0 ? (
				<motion.div className="py-4" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} transition={{ type: 'spring', stiffness: 400, damping: 17 }}>
					{/*<a className="inline-flex items-center cursor-pointer" onClick={likeOnClick}>*/}
					<a className="inline-flex items-center cursor-pointer">
						<span className="mr-1">
							<svg className="fill-rose-600" style={{ width: '24px', height: '24px' }} viewBox="0 0 24 24">
								{likeSig == 'y' ? (
									<path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"></path>
								) : (
									<path d="M12.1 18.55L12 18.65L11.89 18.55C7.14 14.24 4 11.39 4 8.5C4 6.5 5.5 5 7.5 5C9.04 5 10.54 6 11.07 7.36H12.93C13.46 6 14.96 5 16.5 5C18.5 5 20 6.5 20 8.5C20 11.39 16.86 14.24 12.1 18.55M16.5 3C14.76 3 13.09 3.81 12 5.08C10.91 3.81 9.24 3 7.5 3C4.42 3 2 5.41 2 8.5C2 12.27 5.4 15.36 10.55 20.03L12 21.35L13.45 20.03C18.6 15.36 22 12.27 22 8.5C22 5.41 19.58 3 16.5 3Z"></path>
								)}
							</svg>
						</span>
						<span className="text-lg font-bold">{data}</span>
					</a>
				</motion.div>
			) : null}
		</>
	)
}

export default MainCardLikeCnt
