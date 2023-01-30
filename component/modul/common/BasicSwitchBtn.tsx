import React from 'react'

const BasicSwitchBtn = () => {
	return (
		<>
			<span className="p-1 inline-flex border bg-gray-200 rounded-md">
				<button className="px-2 py-1 bg-white shadow rounded">
					<svg className="text-gray-600" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M3 12h18M3 6h18M3 18h18" />
					</svg>
				</button>
				<button className="px-2 py-1  rounded">
					<svg className="text-gray-600" width="25" height="25" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M12.933 3.555v18m0-18h7a2 2 0 012 2v14a2 2 0 01-2 2h-7v-18zm0 0h-7a2 2 0 00-2 2v14a2 2 0 002 2h7v-18z" />
					</svg>
				</button>
			</span>
		</>
	)
}

export default BasicSwitchBtn
