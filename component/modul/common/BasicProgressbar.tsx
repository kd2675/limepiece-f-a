import React from 'react'

type PropsType = {
	rating: number
}

const BasicProgressbar = (props: PropsType) => {
	return (
		<>
			<div className="flex w-full px-4 py-2 bg-white rounded-xl border-2 border-lime-300">
				<div className="flex w-full px-4 gap-2 justify-center">
					{props.rating >= 0 ? <span className="w-4 h-4 border border-lime-300 rounded-xl bg-lime-200"></span> : <span className="w-4 h-4 border border-lime-300 rounded-xl bg-white"></span>}
					{props.rating >= 1 ? <span className="w-4 h-4 border border-lime-300 rounded-xl bg-lime-200"></span> : <span className="w-4 h-4 border border-lime-300 rounded-xl bg-white"></span>}
					{props.rating >= 2 ? <span className="w-4 h-4 border border-lime-300 rounded-xl bg-lime-200"></span> : <span className="w-4 h-4 border border-lime-300 rounded-xl bg-white"></span>}
					{props.rating >= 3 ? <span className="w-4 h-4 border border-lime-300 rounded-xl bg-lime-300"></span> : <span className="w-4 h-4 border border-lime-300 rounded-xl bg-white"></span>}
					{props.rating >= 4 ? <span className="w-4 h-4 border border-lime-300 rounded-xl bg-lime-300"></span> : <span className="w-4 h-4 border border-lime-300 rounded-xl bg-white"></span>}
					{props.rating >= 5 ? <span className="w-4 h-4 border border-lime-300 rounded-xl bg-lime-400"></span> : <span className="w-4 h-4 border border-lime-300 rounded-xl bg-white"></span>}
					{props.rating >= 6 ? <span className="w-4 h-4 border border-lime-300 rounded-xl bg-lime-400"></span> : <span className="w-4 h-4 border border-lime-300 rounded-xl bg-white"></span>}
					{props.rating >= 7 ? <span className="w-4 h-4 border border-lime-300 rounded-xl bg-lime-500"></span> : <span className="w-4 h-4 border border-lime-300 rounded-xl bg-white"></span>}
				</div>
			</div>
		</>
	)
}

export default BasicProgressbar
