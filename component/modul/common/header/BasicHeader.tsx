import React from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import { mainActions } from '@redux/reducers/main'
import { goMainRoute, goPostInsRoute } from '@link/index'
import Image from 'next/image'
import { useSelSiteVisitCntQuery } from '@query/site'

const BasicHeader = () => {
	const dispatch = useDispatch()
	const router = useRouter()

	const goMainPage = goMainRoute()

	const leftSidebarToggleOnClick = () => {
		dispatch(mainActions.isLeftSidebar('y'))
		router.push({ pathname: router.pathname, query: { ...router.query, leftSidebar: '1' }}, undefined, { shallow: true })
	}

	const rightSidebarToggleOnClick = () => {
		dispatch(mainActions.isRightSidebar('y'))
		router.push({ pathname: router.pathname, query: { ...router.query, rightSidebar: '1' }}, undefined, { shallow: true })
	}

	const headerLogoOnClick = () => {
		goMainPage({ type: 'push' })
		router.reload();
	}

	return (
		<>
			<nav className={"fixed z-30 w-full h-16 top-0 text-black dark:text-white"}>
				<div className="xl:mx-96 lg:ml-96 px-3 py-3 lg:px-5 lg:pl-3 bg-gray-50 dark:bg-black bg-gray-50 border-b border-gray-200 dark:border-gray-600 rounded-b-lg">
					<div className="flex justify-between items-center">
						<div className="flex flex-1 justify-start items-center">
							<button
								id="toggleSidebarMobile"
								aria-expanded="true"
								aria-controls="sidebar"
								className="lg:hidden mr-2 cursor-pointer p-2 hover:ring-2 hover:ring-gray-100 focus:ring-2 focus:ring-gray-100 rounded"
								onClick={leftSidebarToggleOnClick}
							>
								<svg id="toggleSidebarMobileHamburger" className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
									<path
										fillRule="evenodd"
										d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
										clipRule="evenodd"
									></path>
								</svg>
								{/*<svg id="toggleSidebarMobileClose" className="w-6 h-6 hidden" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">*/}
								{/*	<path*/}
								{/*		fillRule="evenodd"*/}
								{/*		d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"*/}
								{/*		clipRule="evenodd"*/}
								{/*	></path>*/}
								{/*</svg>*/}
							</button>
							<div onClick={headerLogoOnClick} className="flex cursor-pointer items-center lg:ml-2.5">
								<Image src={'/limepiece1.png'} alt={'메인이미지'} width={40} height={40}></Image>
								<span className="text-3xl font-medium font-fantasy whitespace-nowrap bg-gradient-to-r from-lime-500 via-lime-400 to-lime-400 text-transparent bg-clip-text">LIMEPiece</span>
							</div>
						</div>
						<div className="flex flex-1 justify-end items-center">
							<button
								id="toggleSidebarMobile"
								aria-expanded="true"
								aria-controls="sidebar"
								className="right-0 xl:hidden mr-2 cursor-pointer p-2 hover:ring-2 hover:ring-gray-100 focus:ring-2 focus:ring-gray-100 rounded"
								onClick={rightSidebarToggleOnClick}
							>
								{/*<div className="flex h-12 w-12 items-center rounded-lg bg-gray-200 text-black group-hover:bg-green-200">*/}
									<span className="tag w-full text-center text-xl font-medium text-gray-700 group-hover:text-green-900">
										<svg className="mx-auto h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
											<path
												d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
												strokeLinecap="round"
												strokeLinejoin="round"
											></path>
										</svg>
									</span>
								{/*</div>*/}
							</button>
						</div>
					</div>
				</div>
			</nav>
		</>
	)
}

export default BasicHeader
