import React from 'react'
import SignUp from '@component/modul/signUp/SignUp'
import { basicAnim } from '@motion/BasicAnim'
import { motion } from 'framer-motion'

const Index = () => {
	return (
		<>
			<motion.div className={'overflow-hidden'} initial={basicAnim.initial} animate={basicAnim.animate}>
				<SignUp></SignUp>
			</motion.div>
		</>
	)
}

export default Index
