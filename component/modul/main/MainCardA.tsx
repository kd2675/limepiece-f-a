import React, { useEffect, useRef, useState } from 'react'
import MainCardSwiper from '@component/modul/main/MainCardSwiper'
import BasicImageLoading from '@component/modul/common/BasicImageLoading'
import { useInView } from 'react-intersection-observer'
import { PostType } from '@api/main'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { goDetailRoute } from '@link/index'
import { motion } from 'framer-motion'
import moment from 'moment/moment'
import BasicProfileLogo from '@component/modul/common/BasicProfileLogo'
import MainCardLikeCnt from '@component/modul/main/MainCardLikeCnt'
import { cardVariants, progressbarVariants } from '../../../motion/BasicVariants'
import BasicLimeScorebar from '@component/modul/common/BasicLimeScorebar'
import MainCardCommentCnt from '@component/modul/main/MainCardCommentCnt'
import BasicShowMoreBtn from '@component/modul/common/BasicShowMoreBtn'

type PropsType = PostType

const MainCardA = (props: PropsType) => {
	let router = useRouter()
	let dispatch = useDispatch()
	let goDetailPage = goDetailRoute()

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
				<BasicLimeScorebar
					list={[
						'bg-lime-300 border-lime-300',
						'bg-lime-300 border-lime-300',
						'bg-lime-300 border-lime-300',
						'bg-lime-400 border-lime-400',
						'bg-lime-500 border-lime-500',
						'bg-orange-500 border-orange-500',
						'bg-red-500 border-red-500',
					]}
					rating={7}
				></BasicLimeScorebar>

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
								<button className="rounded-2xl border bg-neutral-100 px-3 py-1 ml-12 text-xs font-semibold">
									{/*{props.categoryPostEntity.map((v, i, a) => {*/}
									{/*	return <div key={v.categoryPostId}>@{v.categoryEntity.categoryContent}</div>*/}
									{/*})}*/}
								</button>
							</div>
						</div>
						<div className="mt-2 right-0 text-xs text-neutral-500">{moment(props.createDate, 'YYYY-MM-DD HH:mm:ss').format('YYYY MM DD HH:mm:ss')}</div>
					</div>

					{inView || isView ? <MainCardSwiper data={props.postPictureEntityList}></MainCardSwiper> : <BasicImageLoading></BasicImageLoading>}

					<div className="w-full mt-4 mb-6 break-words">
						<div className="mb-3 text-xl font-bold">{props.postTitle}</div>
						<span className="text-sm">{props.postShort}</span>
					</div>

					{inView || isView ? (
						<div className="flex items-center justify-between text-slate-500">
							<div className="flex space-x-4 md:space-x-8">
								<MainCardCommentCnt postId={props.postId}></MainCardCommentCnt>
								<MainCardLikeCnt postId={props.postId}></MainCardLikeCnt>
							</div>
						</div>
					) : null}
					<hr></hr>
					<BasicShowMoreBtn showMoreOnClick={showMoreOnClick}></BasicShowMoreBtn>
				</div>
			</motion.article>
		</>
	)
}

export default MainCardA
