import React from 'react'
import { useDispatch } from 'react-redux'
import { mainActions } from '@redux/reducers/main'
import { useRouter } from 'next/router'
import { goPostIns } from '../../../link/main'
import { motion } from 'framer-motion'

type PropsType = {
	title: string
	content: string
	subTitle: string
	btnText: string
	onClick: () => void
}

const MainPostInsCard = (props: PropsType) => {
	const dispatch = useDispatch()
	let router = useRouter()
	let goPostInsPage = goPostIns()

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
					<motion.button
						className="group relative h-12 w-48 overflow-hidden rounded-lg bg-white text-lg shadow"
						whileHover={{ scale: 1.2 }}
						onClick={() => {
							goPostInsPage({ type: 'push' })
						}}
					>
						<div className="absolute group-active:w-full inset-0 w-3 bg-gradient-to-r from-green-500 via-blue-400 to-indigo-400 transition-all duration-[250ms] ease-out group-hover:w-full"></div>
						<span className="relative text-black group-hover:text-white">{props.btnText}</span>
					</motion.button>
				</div>
			</div>
		</>
	)
}

export default MainPostInsCard
