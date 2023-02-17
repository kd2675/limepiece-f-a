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
import BasicComment from "@component/modul/common/BasicComment";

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
				className="flex items-center justify-center mb-4"
				ref={ref}
				key={props.postId}
				variants={emojiVariants}
				initial="hidden"
				whileInView="visible"
				viewport={{ root: ref1, once: true, amount: 0.1 }}
			>
				<div className="rounded-xl border p-5 shadow-md w-full bg-white">
					<div className="flex w-full items-center justify-between border-b pb-3">
						<div className="flex items-center space-x-3">
							<div className="h-8 w-8 rounded-full bg-slate-400 bg-[url('https://i.pravatar.cc/32')]"></div>
							<div className="text-lg font-bold text-slate-700">{props.userEntity.userNick}</div>
						</div>
						<div className="flex items-center space-x-8">
							<button className="rounded-2xl border bg-neutral-100 px-3 py-1 ml-8 text-xs font-semibold">@{props.categoryPostEntity.categoryPostContent}</button>
							<div className="text-xs text-neutral-500">{moment(props.postDate, 'YYYY-MM-DD HH:mm:ss').format('ddd YYYY MM DD HH:mm:ss')}</div>
						</div>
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
									<svg xmlns="http://www.w3.org/2000/svg" className="mr-1.5 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
										<path stroke-linecap="round" stroke-linejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
									</svg>
									<span>{props.postCommentEntityList.length}</span>
								</div>
								<div className="flex cursor-pointer items-center transition hover:text-slate-600">
									<svg xmlns="http://www.w3.org/2000/svg" className="mr-1.5 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
										/>
									</svg>
									<span>{props.postLikeEntityList.length}</span>
								</div>
							</div>
						</div>
					</div>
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

					<div className="w-full cursor-pointer pt-4" onClick={showMoreOnClick}>
						<a className="py-3 px-4 w-full block bg-slate-100 text-center rounded-lg font-medium hover:bg-slate-200 transition ease-in-out delay-75">Show more</a>
					</div>
				</div>
			</motion.article>
		</>
	)
}

export default MainCardA
