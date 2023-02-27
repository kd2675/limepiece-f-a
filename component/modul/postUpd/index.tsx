import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import PostIns from '@component/modul/postIns/PostIns'
import BasicHeader from '@component/modul/header/BasicHeader'
import BasicFooterLogo from '@component/modul/footer/BasicFooterLogo'
import BasicLeftSidebar from '@component/modul/leftSidebar/BasicLeftSidebar'
import BasicRightSidebar from '@component/modul/rightSidebar/BasicRightSidebar'
import BasicFooter from '@component/modul/footer/BasicFooter'
import { motion } from 'framer-motion'
import { basicAnim } from '@motion/BasicAnim'
import BasicLayout from '@component/modul/common/BasicLayout'
import PostUpd from "@component/modul/postUpd/PostUpd";

const Index = () => {
	let dispatch = useDispatch()
	let router = useRouter()

	return (
		<>
			{/*<div className={'overflow-hidden'}>*/}
			{/*	<BasicHeader></BasicHeader>*/}
			{/*	<BasicLeftSidebar></BasicLeftSidebar>*/}
			{/*	<BasicRightSidebar></BasicRightSidebar>*/}
			{/*	<motion.div className="flex text-black dark:text-white" initial={basicAnim.initial} animate={basicAnim.animate}>*/}
			<BasicLayout>
				<PostUpd></PostUpd>
			</BasicLayout>
			{/*	</motion.div>*/}
			{/*	<BasicFooterLogo></BasicFooterLogo>*/}
			{/*	<BasicFooter></BasicFooter>*/}
			{/*</div>*/}
		</>
	)
}

export default Index
