import React from 'react'
import { motion } from 'framer-motion'
import { infinityHideShowVariants, progressbarVariants } from '../../../motion/BasicVariants'

type PropsType = {
	rating: number
}

const BasicProgressbar = (props: PropsType) => {
	const list = [200, 200, 200, 300, 300, 400, 500]
	return (
		<>
			<motion.div variants={progressbarVariants} className="w-full sm:w-6/12 px-4 py-2 bg-white rounded-xl border-2 border-lime-100">
				<div className="flex px-4 gap-2 justify-center">
					{list.map((v, i) => {
						return props.rating > i ? (
							<motion.span variants={infinityHideShowVariants} custom={i} className={'w-4 h-4 border border-lime-200 rounded-xl' + (' bg-lime-' + v)}></motion.span>
						) : (
							<span className="w-4 h-4 border border-lime-200 rounded-xl bg-white"></span>
						)
					})}
				</div>
			</motion.div>
		</>
	)
}

export default BasicProgressbar
