import React from 'react'

const FeedCategoryDropDown = () => {
	return (
		<>
			<div className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-md bg-white py-2 shadow-xl dark:bg-gray-800">
				<a
					href="#"
					className="-mt-2 flex transform items-center p-3 text-sm text-gray-600 transition-colors duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
				>
					<img
						className="mx-1 h-9 w-9 flex-shrink-0 rounded-full object-cover"
						src="https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?ixid=MnwxMjA3fDB8MHxzZWFyY2h8N3x8d29tYW4lMjBibHVlfGVufDB8fDB8fA%3D%3D&ixlib=rb-1.2.1&auto=format&fit=face&w=500&q=200"
						alt="jane avatar"
					/>
					<div className="mx-1">
						<h1 className="text-sm font-semibold text-gray-700 dark:text-gray-200">Jane Doe</h1>
						<p className="text-sm text-gray-500 dark:text-gray-400">janedoe@exampl.com</p>
					</div>
				</a>

				<hr className="border-gray-200 dark:border-gray-700 " />

				<a
					href="#"
					className="block transform px-4 py-3 text-sm capitalize text-gray-600 transition-colors duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
				>
					view profile
				</a>

				<a
					href="#"
					className="block transform px-4 py-3 text-sm capitalize text-gray-600 transition-colors duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
				>
					Settings
				</a>

				<a
					href="#"
					className="block transform px-4 py-3 text-sm capitalize text-gray-600 transition-colors duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
				>
					Keyboard shortcuts
				</a>

				<hr className="border-gray-200 dark:border-gray-700 " />

				<a
					href="#"
					className="block transform px-4 py-3 text-sm capitalize text-gray-600 transition-colors duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
				>
					Company profile
				</a>

				<a
					href="#"
					className="block transform px-4 py-3 text-sm capitalize text-gray-600 transition-colors duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
				>
					Team
				</a>

				<a
					href="#"
					className="block transform px-4 py-3 text-sm capitalize text-gray-600 transition-colors duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
				>
					Invite colleagues
				</a>

				<hr className="border-gray-200 dark:border-gray-700 " />

				<a
					href="#"
					className="block transform px-4 py-3 text-sm capitalize text-gray-600 transition-colors duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
				>
					Help
				</a>
				<a
					href="#"
					className="block transform px-4 py-3 text-sm capitalize text-gray-600 transition-colors duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
				>
					Sign Out
				</a>
			</div>
		</>
	)
}

export default FeedCategoryDropDown
