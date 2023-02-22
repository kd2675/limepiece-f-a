import React, { useEffect, useRef, useState } from 'react'
import MainCardSwiper from '@component/modul/main/MainCardSwiper'
import BasicImageLoading from '@component/modul/common/BasicImageLoading'
import { useInView } from 'react-intersection-observer'
import { PostType } from '@api/main'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { goDetail } from '../../../link/main'
import { motion } from 'framer-motion'
import moment from 'moment/moment'
import BasicComment from '@component/modul/common/BasicComment'
import BasicProfileLogo from '@component/modul/common/BasicProfileLogo'
import MainCardLike from '@component/modul/main/MainCardLike'
import MainCardComment from '@component/modul/main/MainCardComment'
import { cardVariants, progressbarVariants } from '../../../motion/BasicVariants'
import BasicLRBar from '@component/modul/common/BasicLRBar'
import BasicProgressbar from '@component/modul/common/BasicProgressbar'
import BasicLoginModal from '@component/modul/common/BasicLoginModal'

type PropsType = PostType

const MainCardA = (props: PropsType) => {
	let router = useRouter()
	let dispatch = useDispatch()
	let goDetailPage = goDetail()

	const [isView, setIsView] = useState<boolean>(false)
	const [ref, inView] = useInView()

	let ref1 = useRef(null)

	useEffect(() => {
		if (inView) {
			if (!isView) {
				setIsView(true)
			}
		}
	}, [inView])

	const showMoreOnClick = () => {
		goDetailPage({ type: 'push', id: props.postId })
	}
	return (
		<>
			<motion.article
				className="flex-col items-center justify-center mb-4"
				ref={ref}
				key={props.postId}
				variants={cardVariants}
				initial="hidden"
				whileInView="visible"
				viewport={{ root: ref1, once: true, amount: 0.1 }}
			>
				<BasicProgressbar rating={6}></BasicProgressbar>

				<div className="rounded-b-xl border p-5 shadow-md w-full bg-white">
					<div className="w-full items-center justify-between border-b pb-3">
						<div className="flex items-center">
							<div className={'flex-initial'}>
								<BasicProfileLogo></BasicProfileLogo>
							</div>
							<div className={'flex-auto'}>
								<div className="text-lg font-bold text-slate-700">{props.userEntity.userNick}</div>
							</div>
							<div className={'flex-auto flex justify-end'}>
								<button className="rounded-2xl border bg-neutral-100 px-3 py-1 ml-12 text-xs font-semibold">@{props.categoryPostEntity.categoryPostContent}</button>
							</div>
						</div>
						<div className="mt-2 right-0 text-xs text-neutral-500">{moment(props.postDate, 'YYYY-MM-DD HH:mm:ss').format('YYYY MM DD HH:mm:ss')}</div>
					</div>

					{inView || isView ? <MainCardSwiper data={props.postPictureEntityList}></MainCardSwiper> : <BasicImageLoading></BasicImageLoading>}

					<div className="mt-4 mb-6">
						<div className="mb-3 text-xl font-bold">{props.postTitle}</div>
						<div className="text-sm text-neutral-600">{props.postShort}</div>
					</div>

					<div>
						<div className="flex items-center justify-between text-slate-500">
							<div className="flex space-x-4 md:space-x-8">
								<div className="flex cursor-pointer items-center transition hover:text-slate-600">
									<svg xmlns="http://www.w3.org/2000/svg" className="mr-1.5 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
										<path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
									</svg>
									<span>{props.postCommentEntityList.length}</span>
								</div>
								<MainCardLike postId={props.postId} postLikeEntityList={props.postLikeEntityList} userEntity={props.userEntity}></MainCardLike>
							</div>
						</div>
					</div>
					<hr></hr>
					<div className="pt-6">
						{props.postCommentEntityList.map((v, i, a) => {
							if (i == 0) {
								return (
									<div key={v.postCommentId}>
										<MainCardComment {...v}></MainCardComment>
									</div>
								)
							}
						})}
					</div>
					<div className="w-full cursor-pointer pt-4" onClick={showMoreOnClick}>
						<a className="py-3 px-4 w-full block bg-slate-100 text-center rounded-lg font-medium hover:bg-slate-200 transition ease-in-out delay-75">Show more</a>
					</div>
				</div>
			</motion.article>
		</>
	)
}

export default MainCardA
