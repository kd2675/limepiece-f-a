import React from 'react'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import FeedDetailToolbarDel from '@component/modul/feed/detail/FeedDetailToolbarDel'
import FeedDetailToolbarUpd from '@component/modul/feed/detail/FeedDetailToolbarUpd'

type PropsType = {
	feedId: number
	userId: number
}
const FeedDetailToolbar = (props: PropsType) => {
	const router = useRouter()
	const dispatch = useDispatch()

	return (
		<>
			<div className="fixed left-0 z-10 w-full lg:pl-96 xl:pr-96 ">
				<div className="flex-1 overflow-auto rounded-t-lg border bg-gray-50 px-2">
					<div className="flex h-16 items-center justify-between">
						<div className="flex items-center">
							<a
								className="flex cursor-pointer items-center space-x-0.5 rounded-lg border border-gray-300 px-2 py-1 text-gray-700 shadow transition duration-100 hover:bg-gray-200"
								title="Back"
								onClick={() => {
									router.back()
								}}
							>
								<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
									<path
										fillRule="evenodd"
										d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"
										clipRule="evenodd"
									></path>
								</svg>
								<span className="text-sm font-bold">Back</span>
							</a>
							<div className="ml-3 flex items-center">
								<button title="Reload" className="rounded-lg border border-gray-300 px-2 py-1 text-gray-700 shadow transition duration-100 hover:bg-gray-200">
									<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth="2"
											d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
										></path>
									</svg>
								</button>
							</div>
							<span className="mx-3 h-6 w-[.5px] bg-gray-300"></span>
							<div className="flex items-center">
								<div className="flex items-center space-x-2">
									<FeedDetailToolbarUpd feedId={props.feedId} userId={props.userId}></FeedDetailToolbarUpd>
									<FeedDetailToolbarDel feedId={props.feedId} userId={props.userId}></FeedDetailToolbarDel>
								</div>
								<span className="mx-3 h-6 w-[.5px] bg-gray-300"></span>
							</div>
						</div>
						<div className="flex items-center">
							<div className="flex items-center space-x-2">
								<div className="flex items-center space-x-2">
									<button title="Mark As Unread" className="rounded-lg border border-gray-300 px-2 py-1 text-gray-700 shadow transition duration-100 hover:bg-gray-200">
										<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth="2"
												d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
											></path>
										</svg>
									</button>
									<button title="Add Star" className="rounded-lg border border-gray-300 px-2 py-1 text-gray-700 shadow transition duration-100 hover:bg-gray-200">
										<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth="2"
												d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
											></path>
										</svg>
									</button>
								</div>
							</div>
						</div>
						<div className="flex items-center space-x-4 px-2">
							<div className="flex items-center space-x-2">
								<button className="rounded-lg bg-gray-200 p-1.5 text-gray-400" title="Previous Email">
									<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
										<path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"></path>
									</svg>
								</button>
								<button className="rounded-lg bg-gray-200 p-1.5 text-gray-700 transition duration-150 hover:bg-gray-300" title="Nex Email">
									<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
										<path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"></path>
									</svg>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default FeedDetailToolbar
