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
import MainCardLikeCnt from '@component/modul/main/MainCardLikeCnt'
import MainCardComment from '@component/modul/main/MainCardComment'
import { cardVariants, progressbarVariants } from '../../../motion/BasicVariants'
import BasicLRBar from '@component/modul/common/BasicLRBar'
import BasicProgressbar from '@component/modul/common/BasicProgressbar'
import BasicLoginModal from '@component/modul/common/BasicLoginModal'
import MainCardCommentCnt from '@component/modul/main/MainCardCommentCnt'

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
								{/*<MainCardCommentCnt postId={props.postId}></MainCardCommentCnt>*/}
								<MainCardLikeCnt postId={props.postId}></MainCardLikeCnt>
							</div>
						</div>
					</div>
					<hr></hr>
					{/*<div className="pt-6">*/}
					{/*	{props.postCommentEntityList.map((v, i, a) => {*/}
					{/*		if (i == 0) {*/}
					{/*			return (*/}
					{/*				<div key={v.postCommentId}>*/}
					{/*					<MainCardComment {...v}></MainCardComment>*/}
					{/*				</div>*/}
					{/*			)*/}
					{/*		}*/}
					{/*	})}*/}
					{/*</div>*/}
					<div className="w-full cursor-pointer pt-4" onClick={showMoreOnClick}>
						<a className="py-3 px-4 w-full block bg-slate-100 text-center rounded-lg font-medium hover:bg-slate-200 transition ease-in-out delay-75">Show more</a>
					</div>
				</div>
			</motion.article>
		</>
	)
}

export default MainCardA
