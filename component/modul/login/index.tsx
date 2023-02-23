import React from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import Login from '@component/modul/login/Login'
import { motion } from 'framer-motion'
import { basicAnim } from '@motion/BasicAnim'

const Index = () => {
	let dispatch = useDispatch()
	let router = useRouter()
	return (
		<>
			<motion.div className={'overflow-hidden'} initial={basicAnim.initial} animate={basicAnim.animate}>
				<Login></Login>
			</motion.div>
		</>
	)
}

export default Index
