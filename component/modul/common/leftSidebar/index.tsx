import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/router'
import { RootState } from '@redux/store/store'
import ModalBg from '@component/modul/common/ModalBg'
import { AnimatePresence, motion } from 'framer-motion'
import { mainActions } from '@redux/reducers/main'
import { basicLeftSidebarAnim } from '@motion/BasicAnim'
import BasicLeftSidebar from "@component/modul/common/leftSidebar/BasicLeftSidebar";

const Index = () => {
	const dispatch = useDispatch()
	const router = useRouter()

	const isLeftSidebar = useSelector((state: RootState) => state.main.isLeftSidebar)
	const isToken = useSelector((state: RootState) => state.auth.isToken)

	const historyBackHandler = function () {
		if (router.query?.leftSidebar) {
			dispatch(mainActions.isLeftSidebar('n'))
		}
	}

	useEffect(() => {
		if (router.query?.leftSidebar) {
			dispatch(mainActions.isLeftSidebar('y'))
		}
		router.events.on('routeChangeStart', historyBackHandler)
		return () => {
			router.events.off('routeChangeStart', historyBackHandler)
		}
	}, [router.query])

	useEffect(() => {
		console.log('BasicLeftSidebar mount')
	}, [])

	return (
		<>
			{isToken && (
				<>
					<AnimatePresence mode={'wait'} initial={false}>
						{isLeftSidebar == 'y' && (
							<>
								<ModalBg></ModalBg>
								<motion.aside
									id="leftSidebar"
									className={
										'fixed z-30 bg-gray-50 pt-4 dark:bg-black text-gray-900 dark:text-white border-r border-gray-200 dark:border-gray-600 h-full top-0 left-0 flex lg:flex flex-shrink-0 flex-col w-80 sm:w-96'
									}
									aria-label="Sidebar"
									{...basicLeftSidebarAnim}
								>
									<BasicLeftSidebar></BasicLeftSidebar>
								</motion.aside>
							</>
						)}
					</AnimatePresence>
					<>
						{isLeftSidebar == 'n' && (
							<aside
								id="leftSidebar"
								className={'hidden fixed z-30 lg:flex w-96 h-full pt-4 top-0 left-0 bg-gray-50 dark:bg-black text-gray-900 dark:text-white  border-r border-gray-200 dark:border-gray-600'}
								aria-label="Sidebar"
							>
								<BasicLeftSidebar></BasicLeftSidebar>
							</aside>
						)}
					</>
				</>
			)}
		</>
	)
}

export default Index
