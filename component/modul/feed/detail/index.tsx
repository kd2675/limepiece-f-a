import React from 'react'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import BasicLayout from '@component/modul/common/layout/BasicLayout'
import { useFeedDetailQuery } from '@query/detail'
import FeedDetailToolbar from '@component/modul/feed/detail/FeedDetailToolbar'
import moment from 'moment/moment'
import FeedDetailCommentInput from '@component/modul/feed/detail/FeedDetailCommentInput'
import FeedDetailComment from '@component/modul/feed/detail/FeedDetailComment'

const Index = () => {
	const router = useRouter()
	const dispatch = useDispatch()

	const { data } = useFeedDetailQuery(Number(router.query['feedId']))

	return (
		<>
			<BasicLayout>
				{data && (
					<div className="relative mt-16 h-full w-full bg-gray-50 dark:bg-gray-500 lg:ml-96 lg:mr-0 xl:mx-96">
						<FeedDetailToolbar feedId={data.feedId} userId={data.userDTO.userId}></FeedDetailToolbar>
						<div className="mx-auto mt-16 rounded-lg bg-white p-5">
							<div className={'flex'}>
								<div className="relative mb-4 h-12  w-12 rounded-full bg-gray-100 dark:bg-gray-600">
									<div className="relative h-12 w-12 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-600">
										<svg className="absolute -left-1 h-14 w-14 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
											<path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
										</svg>
									</div>
								</div>
								<div className={'ml-4'}>
									<span className="text-xl font-extrabold">{data.userDTO.userNick}</span>
									<br />
									<span className={'text-sm'}>{moment(data.createDate, 'YYYY-MM-DD HH:mm:ss').format(`YYYY/MM/DD|HH:mm:ss`).toString()}</span>
								</div>
							</div>

							<hr></hr>

							<div className="mt-4" dangerouslySetInnerHTML={{ __html: data.feedContent }}></div>
							<hr className="my-6 border-gray-200 dark:border-gray-700 sm:mx-auto lg:my-8" />
							<FeedDetailCommentInput feedId={data.feedId}></FeedDetailCommentInput>
							<FeedDetailComment feedId={data.feedId}></FeedDetailComment>
						</div>
					</div>
				)}
			</BasicLayout>
		</>
	)
}

export default Index
