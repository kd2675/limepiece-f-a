import React from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import { goPostIns } from '../../../link/main'
import Image from 'next/image'
import {useMotionValue, useSpring, motion, useTransform} from 'framer-motion'

const MainPostInsCard = () => {
	const dispatch = useDispatch()
	let router = useRouter()
	let goPostInsPage = goPostIns()

	const postInsBtnOnCline = () => {
		goPostInsPage({ type: 'push' })
	}

	return (
		<>
			<motion.div
				animate={{ backgroundColor: ['hsl(0, 100, 50)', 'hsl(-120, 100, 50)'] }}
				className="rounded-xl p-2 mb-4"
			>
				<div className="bg-gradient-to-r from-lime-50 via-lime-50 to-lime-100 dark:bg-black shadow-xl shadow rounded-md w-full flex flex-col sm:flex-row gap-3 sm:items-center justify-between px-5 py-4 ">
					<div>
						<span className="text-black text-lg font-bold font-sans">라임처럼 상큼한 당신의 일상 한 조각을 공유해보세요!</span>
					</div>
					<div>
						<button className="group relative h-12 w-48 overflow-hidden rounded-lg bg-lime-200 text-lg shadow" onClick={postInsBtnOnCline}>
							<div className="absolute bg-gradient-to-r from-lime-700 via-lime-600 to-lime-500 group-active:w-full inset-0 w-0 ease-out group-hover:w-full"></div>
							<div className={'flex justify-evenly items-center justify-center'}>
								<span className="relative text-black group-hover:text-white font-bold">New Piece!</span>
								<Image className="relative" src={'/limepiece2.png'} width={40} height={40} alt={'로고'}></Image>
							</div>
						</button>
					</div>
				</div>
			</motion.div>
		</>
	)
}

export default MainPostInsCard
