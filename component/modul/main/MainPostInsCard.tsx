import React from 'react'
import { useDispatch } from 'react-redux'
import { mainActions } from '@redux/reducers/main'
import { useRouter } from 'next/router'
import { goPostIns } from '../../../link/main'
import { motion } from 'framer-motion'
import Image from 'next/image'

const MainPostInsCard = () => {
	const dispatch = useDispatch()
	let router = useRouter()
	let goPostInsPage = goPostIns()

	return (
		<>
			<div className="bg-gradient-to-r from-lime-300 via-lime-200 to-lime-100 dark:bg-black mb-4 shadow-xl shadow rounded-md w-full flex flex-col sm:flex-row gap-3 sm:items-center justify-between px-5 py-4 ">
				<Image src={'/limepiece1.png'} width={50} height={50} alt={'로고'}></Image>
				<div>
					<span className="text-purple-800 text-lg font-bold">라임처럼 상큼한 당신의 일상 한 조각을 공유해보세요!</span>
				</div>
				<div>
					<motion.button
						className="group relative h-12 w-48 overflow-hidden rounded-lg bg-white text-lg shadow"
						whileHover={{ scale: 0.9 }}
						onClick={() => {
							goPostInsPage({ type: 'push' })
						}}
					>
						<div className="absolute bg-gradient-to-r from-lime-400 via-lime-500 to-lime-400 group-active:w-full inset-0 w-0 ease-out group-hover:w-full"></div>
						<Image className={'absolute top-0'} src={'/limepiece2.png'} width={50} height={50} alt={'로고'}></Image>
						<span className="relative text-black group-hover:text-white">New Piece!</span>
					</motion.button>
				</div>
			</div>
		</>
	)
}

export default MainPostInsCard
