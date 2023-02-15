import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import MainCardSwiper from '@component/modul/main/MainCardSwiper'
import { useInView } from 'react-intersection-observer'
import { PostType } from '@api/main'
import BasicImageLoading from '@component/modul/common/BasicImageLoading'
import { goDetail } from '../../../link/main'
import moment from 'moment'
import MainCardLike from '@component/modul/main/MainCardLike'
import BasicComment from '@component/modul/common/BasicComment'
import MainCardRipple from '@component/modul/main/MainCardRipple'
import { motion } from 'framer-motion'

type PropsType = PostType

const MainCard = (props: PropsType) => {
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

	const emojiVariants = {
		hidden: { opacity: 0, y: 50 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				y: {
					type: 'spring',
					damping: 10,
					stiffness: 50,
					duration: 0.1,
				},
			},
		},
	}

	return (
		<>
			<motion.article
				className="flex bg-white dark:bg-black flex-col mb-4 p-6 rounded-xl break-inside break-inside-avoid bg-clip-border"
				ref={ref}
				key={props.postId}
				variants={emojiVariants}
				initial="hidden"
				whileInView="visible"
				viewport={{ root: ref1, once: true, amount: 0.1 }}
			>
				<div className=" p-1 rounded pb-6 items-center justify-between">
					<div className="flex">
						<a className="inline-block mr-4" href="#">
							<div className="relative w-12 h-12  bg-gray-100 rounded-full dark:bg-gray-600 mb-4">
								<div className="relative w-12 h-12 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600">
									<svg className="absolute w-14 h-14 text-gray-400 -left-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
										<path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
									</svg>
								</div>
							</div>
						</a>
						<div className="flex flex-col">
							<div>
								<a className="inline-block text-2xl font-bold" href="#">
									{props.userEntity.userNick}
								</a>
							</div>
							<div>@{props.categoryPostEntity.categoryPostContent}</div>
						</div>
					</div>
				</div>
				<h2 className="text-3xl font-extrabold">{props.postTitle}</h2>

				{inView || isView ? <MainCardSwiper data={props.postPictureEntityList}></MainCardSwiper> : <BasicImageLoading></BasicImageLoading>}

				<a className={'text-lg mb-2'}>{props.postShort}</a>

				<a className={'text-sm mb-2'}>{moment(props.postDate, 'YYYY-MM-DD HH:mm:ss').format('ddd YYYY MM DD HH:mm:ss')}</a>
				{props.postDate}
				<br/>
				{moment(props.postDate, 'YYYY-MM-DD HH:mm:ss').toString()}
				<hr></hr>

				<div className={'flex'}>
					<MainCardLike postId={props.postId} postLikeEntityList={props.postLikeEntityList} userEntity={props.userEntity}></MainCardLike>
					<MainCardRipple></MainCardRipple>
				</div>

				{/*<div className="py-4">*/}
				{/*	<a className="inline-flex items-center" href="#">*/}
				{/*		<span className="mr-2">*/}
				{/*			<svg className="fill-rose-600" style={{ width: '24px', height: '24px' }} viewBox="0 0 24 24">*/}
				{/*				<path d="M12.1 18.55L12 18.65L11.89 18.55C7.14 14.24 4 11.39 4 8.5C4 6.5 5.5 5 7.5 5C9.04 5 10.54 6 11.07 7.36H12.93C13.46 6 14.96 5 16.5 5C18.5 5 20 6.5 20 8.5C20 11.39 16.86 14.24 12.1 18.55M16.5 3C14.76 3 13.09 3.81 12 5.08C10.91 3.81 9.24 3 7.5 3C4.42 3 2 5.41 2 8.5C2 12.27 5.4 15.36 10.55 20.03L12 21.35L13.45 20.03C18.6 15.36 22 12.27 22 8.5C22 5.41 19.58 3 16.5 3Z"></path>*/}
				{/*			</svg>*/}
				{/*		</span>*/}
				{/*		<span className="text-lg font-bold">{props.postLikeEntityList.length}</span>*/}
				{/*	</a>*/}
				{/*</div>*/}
				<hr></hr>

				{/*<MainCardCommentInput></MainCardCommentInput>*/}
				{/*Comments content*/}
				<div className="pt-6">
					{props.postCommentEntityList.map((v, i, a) => {
						if (i == 0) {
							return (
								<div key={v.postCommentId}>
									<BasicComment {...v}></BasicComment>
								</div>
							)
						}
					})}
				</div>
				<div className="w-full cursor-pointer" onClick={showMoreOnClick}>
					<a className="py-3 px-4 w-full block bg-slate-100 text-center rounded-lg font-medium hover:bg-slate-200 transition ease-in-out delay-75">Show more</a>
				</div>
			</motion.article>
		</>
	)
}

export default MainCard
