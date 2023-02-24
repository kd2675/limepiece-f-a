import React from 'react'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import DetailToolbarDel from '@component/modul/detail/DetailToolbarDel'
import DetailToolbarUpd from "@component/modul/detail/DetailToolbarUpd";

type PropsType = {
	postId: number
	userId: number
}
const DetailToolbar = (props: PropsType) => {
	const router = useRouter()
	const dispatch = useDispatch()

	return (
		<>
			<div className="z-10 fixed w-full left-0 lg:pl-96 xl:pr-96 ">
				<div className="flex-1 px-2 bg-gray-50 border overflow-auto rounded-t-lg">
					<div className="h-16 flex items-center justify-between">
						<div className="flex items-center">
							<a
								className="flex items-center cursor-pointer text-gray-700 px-2 py-1 space-x-0.5 border border-gray-300 rounded-lg shadow hover:bg-gray-200 transition duration-100"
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
							<div className="flex items-center ml-3">
								<button title="Reload" className="text-gray-700 px-2 py-1 border border-gray-300 rounded-lg shadow hover:bg-gray-200 transition duration-100">
									<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
										></path>
									</svg>
								</button>
							</div>
							<span className="bg-gray-300 h-6 w-[.5px] mx-3"></span>
							<div className="flex items-center">
								<div className="flex items-center space-x-2">
									<DetailToolbarUpd postId={props.postId} userId={props.userId}></DetailToolbarUpd>
									<DetailToolbarDel postId={props.postId} userId={props.userId}></DetailToolbarDel>
								</div>
								<span className="bg-gray-300 h-6 w-[.5px] mx-3"></span>
							</div>
						</div>
						<div className="flex items-center">
							<div className="flex items-center space-x-2">
								<div className="flex items-center space-x-2">
									<button title="Mark As Unread" className="text-gray-700 px-2 py-1 border border-gray-300 rounded-lg shadow hover:bg-gray-200 transition duration-100">
										<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth="2"
												d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
											></path>
										</svg>
									</button>
									<button title="Add Star" className="text-gray-700 px-2 py-1 border border-gray-300 rounded-lg shadow hover:bg-gray-200 transition duration-100">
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
						<div className="px-2 flex items-center space-x-4">
							<div className="flex items-center space-x-2">
								<button className="bg-gray-200 text-gray-400 p-1.5 rounded-lg" title="Previous Email">
									<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
										<path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"></path>
									</svg>
								</button>
								<button className="bg-gray-200 hover:bg-gray-300 text-gray-700 p-1.5 rounded-lg transition duration-150" title="Nex Email">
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

export default DetailToolbar
