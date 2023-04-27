import React, { useEffect, useRef, useState } from 'react'
import PostCardSwiper from '@component/modul/post/PostCardSwiper'
import BasicImageLoading from '@component/modul/common/loading/BasicImageLoading'
import { useInView } from 'react-intersection-observer'
import { PostType } from '@api/post'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { goDetailRoute } from '@link/index'
import { motion } from 'framer-motion'
import moment from 'moment/moment'
import BasicProfileLogo from '@component/modul/common/BasicProfileLogo'
import PostCardLikeCnt from '@component/modul/post/PostCardLikeCnt'
import { cardVariants, progressbarVariants } from '@motion/BasicVariants'
import BasicLimeScorebar from '@component/modul/common/BasicLimeScorebar'
import PostCardCommentCnt from '@component/modul/post/PostCardCommentCnt'
import BasicShowMoreBtn from '@component/modul/common/btn/BasicShowMoreBtn'

type PropsType = PostType

const PostCardA = (props: PropsType) => {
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
				className="mb-4 flex-col items-center justify-center"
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

				<div className="w-full rounded-b-xl border bg-white p-5 shadow-md">
					<div className="w-full items-center justify-between border-b pb-3">
						<div className="flex items-center">
							<div className={'flex-initial'}>
								<BasicProfileLogo></BasicProfileLogo>
							</div>
							<div className={'flex-auto'}>
								<div className="text-lg font-bold text-slate-700">{props.userDTO.userNick}</div>
							</div>
							<div className={'flex flex-auto justify-end'}>
								<button className="ml-12 rounded-2xl border bg-neutral-100 px-3 py-1 text-xs font-semibold">
									{props.categoryPostDTOList.map((v, i, a) => {
										return <div key={v.categoryPostId}>#{v.categoryContent}</div>
									})}
								</button>
							</div>
						</div>
						<div className="right-0 mt-2 text-xs text-neutral-500">{moment(props.createDate, 'YYYY-MM-DD HH:mm:ss').format('YYYY MM DD HH:mm:ss')}</div>
					</div>

					{inView || isView ? <PostCardSwiper data={props.postPictureDTOList}></PostCardSwiper> : <BasicImageLoading></BasicImageLoading>}

					<div className="mt-4 mb-6 w-full break-words">
						<div className="mb-3 text-xl font-bold">{props.postTitle}</div>
						<span className="text-sm">{props.postShort}</span>
					</div>

					{inView || isView ? (
						<div className="flex items-center justify-between text-slate-500">
							<div className="flex space-x-4 md:space-x-8">
								<PostCardCommentCnt postId={props.postId}></PostCardCommentCnt>
								<PostCardLikeCnt postId={props.postId}></PostCardLikeCnt>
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

export default PostCardA
