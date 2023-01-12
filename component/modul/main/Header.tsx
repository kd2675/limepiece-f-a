import React from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import { mainActions } from '@redux/reducers/main'

const Header = () => {
	let dispatch = useDispatch()
	let router = useRouter()

	const onClick = () => {
		dispatch(mainActions.isLeftSidebar())
	}
	return (
		<>
			<nav className="bg-white border-b border-gray-200 fixed z-30 w-full">
				<div className="px-3 py-3 lg:px-5 lg:pl-3">
					<div className="flex items-center justify-between">
						<div className="flex items-center justify-start">
							<button
								id="toggleSidebarMobile"
								aria-expanded="true"
								aria-controls="sidebar"
								className="lg:hidden mr-2 text-gray-600 hover:text-gray-900 cursor-pointer p-2 hover:bg-gray-100 focus:bg-gray-100 focus:ring-2 focus:ring-gray-100 rounded"
								onClick={() => {
									onClick()
								}}
							>
								<svg id="toggleSidebarMobileHamburger" className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
									<path
										fill-rule="evenodd"
										d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
										clip-rule="evenodd"
									></path>
								</svg>
							</button>
							<a href="#" className="text-xl font-bold flex items-center lg:ml-2.5">
								<img src="https://demo.themesberg.com/windster/images/logo.svg" className="h-6 mr-2" alt="Windster Logo" />
								<span className="self-center whitespace-nowrap">Windster</span>
							</a>

						</div>
						<div className="flex items-center justify-end">
							<a
								href="#"
								className="hidden sm:inline-flex text-white bg-cyan-600 hover:bg-cyan-700 focus:ring-4 focus:ring-cyan-200 font-medium rounded-lg text-sm px-3 py-2.5 text-center items-center mr-2"
							>
								회원가입
							</a>
							<a
								href="#"
								className="hidden sm:inline-flex text-white bg-cyan-600 hover:bg-cyan-700 focus:ring-4 focus:ring-cyan-200 font-medium rounded-lg text-sm px-3 py-2.5 text-center items-center mr-3"
							>
								로그인
							</a>
						</div>
					</div>
				</div>
			</nav>
		</>
	)
}

export default Header
