import React from 'react'
import {useDispatch} from "react-redux";
import {mainActions} from "@redux/reducers/main";
import {useRouter} from "next/router";
import {goPostIns} from "../../../link/main";

type PropsType = {
	title: string
	content: string
	subTitle: string
	btnText: string
	onClick: () => void
}

const MainPostInsCard = (props: PropsType) => {
	const dispatch = useDispatch();
	let router = useRouter();
	let goPostInsPage = goPostIns();

	return (
		<>
			<div className="bg-white dark:bg-black mb-4 shadow-xl shadow rounded-md w-full flex flex-col sm:flex-row gap-3 sm:items-center justify-between px-5 py-4 ">
				<div>
					<span className="text-purple-800 text-sm">{props.title}</span>
					<h3 className="font-bold mt-px">{props.content}</h3>
					<div className="flex items-center gap-3 mt-2">
						<span className="bg-purple-100 text-purple-700 rounded-full px-3 py-1 text-sm">{props.subTitle}</span>
					</div>
				</div>
				<div>
					<button
						className="bg-purple-900 text-white font-medium px-4 py-2 rounded-md flex gap-1 items-center"
						onClick={() => {
							goPostInsPage({type: 'push'})
						}}
					>
						{props.btnText}{' '}
						<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
							<path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
						</svg>
					</button>
				</div>
			</div>
		</>
	)
}

export default MainPostInsCard
