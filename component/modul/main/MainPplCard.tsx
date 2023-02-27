import React from 'react'
type PropsType = {
	title: string
	content: string
}
const MainPplCard = (props:PropsType) => {
	return (
		<>
			<div className="w-full mb-4">
				<div className="bg-white shadow rounded-lg p-4 sm:p-6 xl:p-8">
					<div className="flex items-center justify-between mb-4">
						<div className="flex-shrink-0">
							<span className="text-2xl sm:text-3xl leading-none font-bold text-gray-900">pplCard</span>
							<h3 className="text-base font-normal text-gray-500">{props.title}</h3>
						</div>
						<div className="flex items-center justify-end flex-1 text-green-500 text-base font-bold">
							{props.content}
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default MainPplCard;