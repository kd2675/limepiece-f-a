import React from 'react'
import { motion } from 'framer-motion'
import { infinityHideShowVariants, progressbarVariants } from '../../../motion/BasicVariants'

type PropsType = {
	rating: number
}

const BasicProgressbar = (props: PropsType) => {
	const list = [200, 200, 200, 200, 200, 200, 200]
	return (
		<>
			<motion.div variants={progressbarVariants} className="w-full sm:w-6/12 px-4 py-2 bg-white rounded-t-xl border-2 border-lime-300">
				<div className="flex px-4 gap-2 items-center justify-center">
					<motion.span variants={infinityHideShowVariants} className={'text-sm text-lime-500 font-fantasy'}>LimeScore : </motion.span>
					{list.map((v, i) => {
						return props.rating > i ? (
							<motion.span key={i} variants={infinityHideShowVariants} custom={i} className={'w-4 h-4 border border-lime-200 rounded-xl bg-lime-400'}></motion.span>
						) : (
							<span key={i} className="w-4 h-4 border border-lime-200 rounded-xl bg-white"></span>
						)
					})}
				</div>
			</motion.div>
		</>
	)
}

export default BasicProgressbar
