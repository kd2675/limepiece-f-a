import React, { useEffect, useState } from 'react'
import Main from '@component/modul/main/Main'
import { useRouter } from 'next/router'
import BasicHeader from '@component/modul/common/BasicHeader'
import BasicFooterLogo from '@component/modul/common/BasicFooterLogo'
import BasicLeftSidebar from '@component/modul/common/BasicLeftSidebar'
import BasicRightSidebar from '@component/modul/common/BasicRightSidebar'
import BasicYg from '@component/modul/common/BasicYG'
import BasicFooter from '@component/modul/common/BasicFooter'
import { motion } from 'framer-motion'
import { basicAnim } from '@motion/BasicAnim'
import BasicLayout from '@component/modul/common/BasicLayout'

const Index = () => {
	let router = useRouter()

	return (
		<>
			{/*<div className={'overflow-hidden'}>*/}
			{/*<BasicHeader></BasicHeader>*/}
			{/*<BasicLeftSidebar></BasicLeftSidebar>*/}
			{/*<BasicRightSidebar></BasicRightSidebar>*/}
			{/*<motion.div className="flex text-black dark:text-white" initial={basicAnim.initial} animate={basicAnim.animate}>*/}
			<BasicLayout>
				<Main></Main>
			</BasicLayout>
			{/*	</motion.div>*/}
			{/*	<BasicFooterLogo></BasicFooterLogo>*/}
			{/*	<BasicFooter></BasicFooter>*/}
			{/*</div>*/}
		</>
	)
}

export default Index
