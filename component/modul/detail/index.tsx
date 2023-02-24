import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import Detail from '@component/modul/detail/Detail'
import BasicHeader from '@component/modul/common/BasicHeader'
import BasicLeftSidebar from '@component/modul/common/BasicLeftSidebar'
import BasicRightSidebar from '@component/modul/common/BasicRightSidebar'
import BasicFooterLogo from '@component/modul/common/BasicFooterLogo'
import BasicFooter from '@component/modul/common/BasicFooter'
import { motion } from 'framer-motion'
import { basicAnim } from '@motion/BasicAnim'
import BasicLayout from '@component/modul/common/BasicLayout'

const Index = () => {
	const router = useRouter()
	const dispatch = useDispatch()

	return (
		<>
			{/*<div className={'overflow-hidden h-full'}>*/}
			{/*	<BasicHeader></BasicHeader>*/}
			{/*	<BasicLeftSidebar></BasicLeftSidebar>*/}
			{/*	<BasicRightSidebar></BasicRightSidebar>*/}
			{/*	<motion.div className="flex text-black dark:text-white h-full" initial={basicAnim.initial} animate={basicAnim.animate}>*/}
			<BasicLayout>
				<Detail></Detail>
			</BasicLayout>
			{/*	</motion.div>*/}
			{/*	<BasicFooterLogo></BasicFooterLogo>*/}
			{/*	<BasicFooter></BasicFooter>*/}
			{/*</div>*/}
		</>
	)
}

export default Index
