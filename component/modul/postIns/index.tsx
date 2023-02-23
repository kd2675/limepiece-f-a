import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import PostIns from '@component/modul/postIns/PostIns'
import BasicHeader from '@component/modul/common/BasicHeader'
import BasicFooterLogo from '@component/modul/common/BasicFooterLogo'
import BasicLeftSidebar from '@component/modul/common/BasicLeftSidebar'
import BasicRightSidebar from '@component/modul/common/BasicRightSidebar'
import BasicFooter from '@component/modul/common/BasicFooter'
import { motion } from 'framer-motion'
import { basicAnim } from '@motion/BasicAnim'

const Index = () => {
	let dispatch = useDispatch()
	let router = useRouter()

	return (
		<>
			<motion.div className={'overflow-hidden'}>
				<BasicHeader></BasicHeader>
				<BasicLeftSidebar></BasicLeftSidebar>
				<BasicRightSidebar></BasicRightSidebar>
				<motion.div className="flex text-black dark:text-white" initial={basicAnim.initial} animate={basicAnim.animate}>
					<PostIns></PostIns>
				</motion.div>
				<BasicFooterLogo></BasicFooterLogo>
				<BasicFooter></BasicFooter>
			</motion.div>
		</>
	)
}

export default Index
