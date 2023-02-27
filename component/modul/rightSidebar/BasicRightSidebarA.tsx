import React from 'react'

const BasicRightSidebarA = () => {
	return (
		<>
			<div className="my-4 flex flex-col 2xl:flex-row space-y-4 2xl:space-y-0 2xl:space-x-4">
				<div className="w-full flex flex-col 2xl:w-1/3">
					<div className="flex-1 bg-white rounded-lg shadow-xl p-8">
						<h4 className="text-xl text-gray-900 font-bold">Personal Info</h4>
						<ul className="mt-2 text-gray-700">
							<li className="flex border-y py-2">
								<span className="font-bold w-24">NickName:</span>
								<span className="text-gray-700">Amanda S. Ross</span>
							</li>
							<li className="flex border-b py-2">
								<span className="font-bold w-24">Email:</span>
								<span className="text-gray-700">amandaross@example.com</span>
							</li>
							<li className="flex border-b py-2">
								<span className="font-bold w-24">Joined:</span>
								<span className="text-gray-700">10 Jan 2022 (25 days ago)</span>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</>
	)
}

export default BasicRightSidebarA
