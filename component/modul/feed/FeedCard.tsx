import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import FeedCardSwiper from '@component/modul/feed/FeedCardSwiper'
import { useInView } from 'react-intersection-observer'
import { FeedType } from 'api/feed'
import BasicImageLoading from '@component/modul/common/loading/BasicImageLoading'
import { goFeedDetailRoute } from '@link/index'
import moment from 'moment'
import FeedCardLikeCnt from '@component/modul/feed/FeedCardLikeCnt'
import BasicComment from '@component/modul/common/BasicComment'
import FeedCardRipple from '@component/modul/feed/FeedCardRipple'
import { motion } from 'framer-motion'
import BasicProfileLogo from '@component/modul/common/BasicProfileLogo'

type PropsType = FeedType

const FeedCard = (props: PropsType) => {
	let router = useRouter()
	let dispatch = useDispatch()
	let goDetailPage = goFeedDetailRoute()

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
		goDetailPage({ type: 'push', id: props.feedId })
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
			{/*<motion.article*/}
			{/*	className="flex bg-white dark:bg-black flex-col mb-4 p-6 rounded-xl break-inside break-inside-avoid bg-clip-border"*/}
			{/*	ref={ref}*/}
			{/*	key={props.feedId}*/}
			{/*	variants={emojiVariants}*/}
			{/*	initial="hidden"*/}
			{/*	whileInView="visible"*/}
			{/*	viewport={{ root: ref1, once: true, amount: 0.1 }}*/}
			{/*>*/}
			{/*	<div className=" p-1 rounded pb-6 items-center justify-between">*/}
			{/*		<div className="flex">*/}
			{/*			<BasicProfileLogo></BasicProfileLogo>*/}
			{/*			<div className="flex flex-col">*/}
			{/*				<div>*/}
			{/*					<a className="inline-block text-2xl font-bold" href="#">*/}
			{/*						{props.userEntity.userNick}*/}
			{/*					</a>*/}
			{/*				</div>*/}
			{/*				<div>@{props.categoryFeedEntity.categoryFeedContent}</div>*/}
			{/*			</div>*/}
			{/*		</div>*/}
			{/*	</div>*/}
			{/*	<h2 className="text-3xl font-extrabold">{props.feedTitle}</h2>*/}

			{/*	{inView || isView ? <MainCardSwiper data={props.feedPictureEntityList}></MainCardSwiper> : <BasicImageLoading></BasicImageLoading>}*/}

			{/*	<a className={'text-lg mb-2'}>{props.feedShort}</a>*/}

			{/*	<a className={'text-sm mb-2'}>{moment(props.createDate, 'YYYY-MM-DD HH:mm:ss').format('ddd YYYY MM DD HH:mm:ss')}</a>*/}

			{/*	<hr></hr>*/}

			{/*	<div className={'flex'}>*/}
			{/*		<MainCardLikeCnt feedId={props.feedId} feedLikeEntityList={props.feedLikeEntityList} userEntity={props.userEntity}></MainCardLikeCnt>*/}
			{/*		<MainCardRipple></MainCardRipple>*/}
			{/*	</div>*/}

			{/*	<hr></hr>*/}

			{/*	/!*<MainCardCommentInput></MainCardCommentInput>*!/*/}
			{/*	/!*Comments content*!/*/}
			{/*	<div className="pt-6">*/}
			{/*		{props.feedCommentEntityList.map((v, i, a) => {*/}
			{/*			if (i == 0) {*/}
			{/*				return (*/}
			{/*					<div key={v.feedCommentId}>*/}
			{/*						<BasicComment {...v}></BasicComment>*/}
			{/*					</div>*/}
			{/*				)*/}
			{/*			}*/}
			{/*		})}*/}
			{/*	</div>*/}
			{/*	<div className="w-full cursor-pointer" onClick={showMoreOnClick}>*/}
			{/*		<a className="py-3 px-4 w-full block bg-slate-100 text-center rounded-lg font-medium hover:bg-slate-200 transition ease-in-out delay-75">Show more</a>*/}
			{/*	</div>*/}
			{/*</motion.article>*/}
		</>
	)
}

export default FeedCard
