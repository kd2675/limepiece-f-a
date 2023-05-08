import React from 'react'
type PropsType = {
	title: string
	content: string
}
const FeedPplCard = (props: PropsType) => {
	return (
		<>
			<div className="mb-4 w-full">
				<div className="rounded-lg bg-white p-4 shadow sm:p-6 xl:p-8">
					<div className="mb-4 flex items-center justify-between">
						<div className="flex-shrink-0">
							<span className="text-2xl font-bold leading-none text-gray-900 sm:text-3xl">pplCard</span>
							<h3 className="text-base font-normal text-gray-500">{props.title}</h3>
						</div>
						<div className="flex flex-1 items-center justify-end text-base font-bold text-green-500">{props.content}</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default FeedPplCard
