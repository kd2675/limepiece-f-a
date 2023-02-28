import React from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import { mainActions } from '@redux/reducers/main'
import { goMainRoute, goPostInsRoute } from '@link/index'
import Image from 'next/image'
import {useSelSiteVisitCntQuery} from "@query/site";

const BasicHeader = () => {
	const dispatch = useDispatch()
	const router = useRouter()

	const goMainPage = goMainRoute()

	const leftSidebarToggleOnClick = () => {
		dispatch(mainActions.isLeftSidebar('y'))
		router.push({ pathname: router.pathname, query: { ...router.query, leftSidebar: '1' } })
	}

	const headerLogoOnClick = () => {
		goMainPage({ type: 'push' })
	}

	return (
		<>
			<nav className="fixed z-30 top-0 bg-gray-50 dark:bg-black text-black dark:text-white border-b border-gray-200 dark:border-gray-600 rounded-b-lg w-full lg:ml-96 pr-96 h-16">
				<div className="px-3 py-3 lg:py-4 lg:px-5 lg:pl-3">
					<div className="flex justify-between items-center">
						<div className="flex justify-start items-center">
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
					</div>
				</div>
			</nav>
		</>
	)
}

export default BasicHeader
