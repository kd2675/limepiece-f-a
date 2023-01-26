import React from 'react'

const MainCategory = () => {
	return (
		<>
			<div className="fixed z-10 bg-gray-50 dark:bg-black dark:text-white left-0 right-0 dark:border dark:border-white">
				<div className="flex justify-center xl:mx-96 lg:ml-96 lg:mr-0">
					<div className="rounded-b-lg shadow-md flex w-full p-2 justify-between h-12 lg:h-fit items-center">
						<button className="ml-12 border-slate-500 dark:border-slate-100 hover:text-blue-500 dark:hover:text-blue-400 border hover:border-blue-500 dark:hover:border-blue-400 w-6 h-6 rounded-xl duration-150 hover:scale-105 active:scale-95">
							<svg height="22" viewBox="0 0 21 21" width="22" xmlns="http://www.w3.org/2000/svg">
								<g fill="none" fillRule="evenodd" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" transform="translate(2 2)">
									<path d="m9.55 11.4-3-2.9 3-3"></path>
								</g>
							</svg>
						</button>

						<button className="relative flex items-center p-2 text-sm text-gray-600 border-transparent rounded-md focus:border-blue-500 focus:ring-opacity-40 dark:focus:ring-opacity-40 focus:ring-blue-300 dark:focus:ring-blue-400 focus:ring dark:text-white dark:bg-gray-800 focus:outline-none">
							<span className="ml-2">전체</span>
							<svg className="w-12 right-0 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M12 15.713L18.01 9.70299L16.597 8.28799L12 12.888L7.40399 8.28799L5.98999 9.70199L12 15.713Z" fill="currentColor"></path>
							</svg>
						</button>

						<button className="mr-12 border-slate-500 dark:border-slate-100 hover:text-blue-500 dark:hover:text-blue-400 border hover:border-blue-500 dark:hover:border-blue-400 w-6 h-6 rounded-xl duration-150 hover:scale-105 active:scale-95">
							<svg height="22" viewBox="0 0 21 21" width="22" xmlns="http://www.w3.org/2000/svg">
								<g fill="none" fillRule="evenodd" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" transform="translate(2 2)">
									<path d="m7.5 11.5 3-3-3.068-3"></path>
								</g>
							</svg>
						</button>
					</div>
				</div>
			</div>
		</>
	)
}

export default MainCategory
