import React from 'react'
import BasicLRBar from '@component/modul/common/BasicLRBar'

const BasicRightSidebar = () => {
	return (
		<>
			<aside
				id="rightSidebar"
				className="fixed hidden bg-gray-50 dark:bg-black mt-10 z-30 h-full top-0 right-0 xl:flex lg:hidden flex-shrink-0 flex-col w-96 transition-width duration-75"
				aria-label="Sidebar"
			>
				<div className="relative flex-1 flex flex-col min-h-0 border-l border-gray-200 dark:border-gray-600 pt-0">
					<div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
						<div className="flex-1 px-3 divide-y space-y-1">
							<BasicLRBar></BasicLRBar>
							<section className="flex flex-col p-4 w-full max-w-sm flex-none bg-gray-100 min-h-0 overflow-auto">
								<h1 className="font-semibold mb-3">Updates to your tickets</h1>
								<ul>
									<li>
										<article className="cursor-pointer border rounded-md p-3 bg-white flex text-gray-700 mb-2 hover:border-green-500 focus:outline-none focus:border-green-500">
											<span className="flex-none pt-1 pr-2">
												<img className="h-8 w-8 rounded-md" src="https://raw.githubusercontent.com/bluebrown/tailwind-zendesk-clone/master/public/assets/avatar.png" />
											</span>
											<div className="flex-1">
												<header className="mb-1">
													Tarun T <span className="font-semibold">commented</span> on
													<h1 className="inline">"RE: WPMS issue".</h1>
												</header>
												<p className="text-gray-600">Hi Mazhar, Please note this issue comes when user is not closing or logout sy…</p>
												<footer className="text-gray-500 mt-2 text-sm">Friday 22:16</footer>
											</div>
										</article>
									</li>
									<li>
										<article className="cursor-pointer border rounded-md p-3 bg-white flex text-gray-700 mb-2 hover:border-green-500 focus:outline-none focus:border-green-500">
											<span className="flex-none pt-1 pr-2">
												<img className="h-8 w-8 rounded-md" src="https://raw.githubusercontent.com/bluebrown/tailwind-zendesk-clone/master/public/assets/avatar.png" />
											</span>
											<div className="flex-1">
												<header className="mb-1">
													Tarun T <span className="font-semibold">commented</span> on
													<h1 className="inline">"RE: WPMS issue".</h1>
												</header>
												<p className="text-gray-600">Hi Mazhar, Please note this issue comes when user is not closing or logout sy…</p>
												<footer className="text-gray-500 mt-2 text-sm">Friday 22:16</footer>
											</div>
										</article>
									</li>
									<li>
										<article className="cursor-pointer border rounded-md p-3 bg-white flex text-gray-700 mb-2 hover:border-green-500 focus:outline-none focus:border-green-500">
											<span className="flex-none pt-1 pr-2">
												<img className="h-8 w-8 rounded-md" src="https://raw.githubusercontent.com/bluebrown/tailwind-zendesk-clone/master/public/assets/avatar.png" />
											</span>
											<div className="flex-1">
												<header className="mb-1">
													Tarun T <span className="font-semibold">commented</span> on
													<h1 className="inline">"RE: WPMS issue".</h1>
												</header>
												<p className="text-gray-600">Hi Mazhar, Please note this issue comes when user is not closing or logout sy…</p>
												<footer className="text-gray-500 mt-2 text-sm">Friday 22:16</footer>
											</div>
										</article>
									</li>
									<li>
										<article className="cursor-pointer border rounded-md p-3 bg-white flex text-gray-700 mb-2 hover:border-green-500 focus:outline-none focus:border-green-500">
											<span className="flex-none pt-1 pr-2">
												<img className="h-8 w-8 rounded-md" src="https://raw.githubusercontent.com/bluebrown/tailwind-zendesk-clone/master/public/assets/avatar.png" />
											</span>
											<div className="flex-1">
												<header className="mb-1">
													Tarun T <span className="font-semibold">commented</span> on
													<h1 className="inline">"RE: WPMS issue".</h1>
												</header>
												<p className="text-gray-600">Hi Mazhar, Please note this issue comes when user is not closing or logout sy…</p>
												<footer className="text-gray-500 mt-2 text-sm">Friday 22:16</footer>
											</div>
										</article>
									</li>

								</ul>
							</section>
						</div>
					</div>
				</div>
			</aside>
		</>
	)
}

export default BasicRightSidebar
