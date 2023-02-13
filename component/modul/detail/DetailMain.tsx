import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import DetailToolbar from '@component/modul/detail/DetailToolbar'
import { usePostDetailQuery } from '../../../query/detail'
import moment from 'moment'
import DetailCommentInput from '@component/modul/detail/DetailCommentInput'
import BasicComment from "@component/modul/common/BasicComment";
import { motion } from "framer-motion";

type PropsType = {}

const DetailMain = (props: PropsType) => {
	const router = useRouter()
	const dispatch = useDispatch()

	const { data } = usePostDetailQuery(Number(router.query['postId']))

	const slideVariants = {
		hidden: (direction: "next" | "prev") => ({
			x: direction === "next" ? 500 : -500,
			opacity: 0,
			scale: 0.9,
			transition: { duration: 0.3 }
		}),
		visible: {
			x: 0,
			opacity: 1,
			scale: 1,
			transition: { duration: 0.3 }
		},
		exit: (direction: "next" | "prev") => ({
			x: direction === "next" ? -500 : 500,
			opacity: 0,
			scale: 0.9,
			transition: { duration: 0.3 }
		})
	};

	return (
		<>
			{data && (
				<motion.div className="bg-gray-50 dark:bg-gray-500 h-full w-full relative xl:mx-96 lg:ml-96 lg:mr-0 mt-16">
					<DetailToolbar></DetailToolbar>
					<div className="mx-auto bg-white p-5 mt-16 rounded-lg">
						<div className={'flex'}>
							<div className="relative w-12 h-12  bg-gray-100 rounded-full dark:bg-gray-600 mb-4">
								<div className="relative w-12 h-12 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600">
									<svg className="absolute w-14 h-14 text-gray-400 -left-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
										<path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
									</svg>
								</div>
							</div>
							<div className={'ml-4'}>
								<span className="font-extrabold text-xl">{data.userEntity.userNick}</span>
								<br />
								<span className={'text-sm'}>{moment(data.postDate, 'YYYY-MM-DD HH:mm:ss').format(`YYYY/MM/DD|HH:mm:ss`).toString()}</span>
							</div>
						</div>

						<hr></hr>

						<div className="mt-4" dangerouslySetInnerHTML={{ __html: data.postContent }}></div>
						<DetailCommentInput postId={data.postId}></DetailCommentInput>
						{data.postCommentEntityList.map((v) => {
							return (
								<div key={v.postCommentId}>
									<BasicComment {...v}></BasicComment>
								</div>
							)
						})}
					</div>
				</motion.div>
			)}
		</>
	)
}

export default DetailMain
