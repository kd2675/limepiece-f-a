import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import MainCardSwiper from '@component/modul/main/MainCardSwiper'
import { useInView } from 'react-intersection-observer'
import { PostType } from '@api/main'
import BasicImageLoading from '@component/modul/common/BasicImageLoading'
import { goDetail } from '../../../link/main'
import MainCardComment from '@component/modul/main/MainCardComment'
import MainCardCommentInput from "@component/modul/main/MainCardCommentInput";
import moment from "moment";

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

	return (
		<>
			<article className="flex bg-white dark:bg-black flex-col mb-4 p-6 rounded-xl break-inside break-inside-avoid bg-clip-border" ref={ref}>
				<div className=" p-1 rounded pb-6 items-center justify-between">
					<div className="flex">
						<a className="inline-block mr-4" href="#">
							<img className="rounded-full max-w-none w-12 h-12" src="https://randomuser.me/api/portraits/men/35.jpg" />
						</a>
						<div className="flex flex-col">
							<div>
								<a className="inline-block text-lg font-bold" href="#">
									{props.userEntity.userNick}
								</a>
							</div>
							<div>{moment(props.postDate, 'YYYY-MM-DD HH:mm:ss').format("ddd YYYY MM DD HH:MM:ss")}</div>

						</div>
					</div>
				</div>
				<h2 className="text-3xl font-extrabold">{props.postTitle}</h2>

				{inView || isView ? <MainCardSwiper data={props.postPictureEntityList}></MainCardSwiper> : <BasicImageLoading></BasicImageLoading>}

				<p>{props.postShort}</p>
				<div className="py-4">
					<a className="inline-flex items-center" href="#">
						<span className="mr-2">
							<svg className="fill-rose-600" style={{ width: '24px', height: '24px' }} viewBox="0 0 24 24">
								<path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"></path>
							</svg>
						</span>
						<span className="text-lg font-bold">34</span>
					</a>
				</div>
				<hr></hr>
				{/*<MainCardCommentInput></MainCardCommentInput>*/}
				{/*Comments content*/}
				<div className="pt-6">
					{props.postCommentEntityList.map((v, i, a) => {
						return (
							<div key={v.postCommentId}>
								<MainCardComment {...v}></MainCardComment>
							</div>
						)
					})}
				</div>
				<div className="w-full cursor-pointer" onClick={showMoreOnClick}>
					<a className="py-3 px-4 w-full block bg-slate-100 text-center rounded-lg font-medium hover:bg-slate-200 transition ease-in-out delay-75">Show more</a>
				</div>
			</article>
		</>
	)
}

export default MainCard
