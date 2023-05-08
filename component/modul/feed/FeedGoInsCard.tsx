import React from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import { goFeedInsRoute } from '@link/index'
import Image from 'next/image'
import { useMotionValue, useSpring, motion, useTransform } from 'framer-motion'

const FeedGoInsCard = () => {
	const dispatch = useDispatch()
	let router = useRouter()
	let goFeedInsPage = goFeedInsRoute()

	const feedInsBtnOnCline = () => {
		goFeedInsPage({ type: 'push' })
	}

	return (
		<>
			<motion.div animate={{ backgroundColor: ['hsl(0, 100, 50)', 'hsl(-120, 100, 50)'] }} className="mb-4 rounded-xl p-2">
				<div className="flex w-full flex-col justify-between gap-3 rounded-md bg-gradient-to-r from-lime-50 via-lime-50 to-lime-100 px-5 py-4 shadow-xl shadow dark:bg-black sm:flex-row sm:items-center ">
					<div>
						<span className="font-sans text-lg font-bold text-black">당신의 일상 한 조각을 공유해보세요!</span>
					</div>
					<div>
						<button className="group relative h-12 w-48 overflow-hidden rounded-lg bg-lime-200 text-lg shadow" onClick={feedInsBtnOnCline}>
							<div className="absolute inset-0 w-0 bg-gradient-to-r from-lime-700 via-lime-600 to-lime-500 ease-out group-hover:w-full group-active:w-full"></div>
							<div className={'flex items-center justify-center justify-evenly'}>
								<span className="relative font-bold text-black group-hover:text-white">New Piece!</span>
								<Image className="relative" src={'/limepiece2.png'} width={40} height={40} alt={'로고'}></Image>
							</div>
						</button>
					</div>
				</div>
			</motion.div>
		</>
	)
}

export default FeedGoInsCard
