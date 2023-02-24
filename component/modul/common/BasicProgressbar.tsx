import React from 'react'
import { motion } from 'framer-motion'
import { infinityHideShowVariants, progressbarVariants } from '../../../motion/BasicVariants'

type PropsType = {
	rating: number
}

const BasicProgressbar = (props: PropsType) => {
	const list = [
		'bg-lime-300 border-lime-300',
		'bg-lime-300 border-lime-300',
		'bg-lime-300 border-lime-300',
		'bg-lime-400 border-lime-400',
		'bg-lime-500 border-lime-500',
		'bg-orange-500 border-orange-500',
		'bg-red-500 border-red-500',
	]
	return (
		<>
			<motion.div variants={progressbarVariants} className="w-full sm:w-6/12 px-4 py-2 bg-white rounded-t-xl border-2 border-lime-300">
				<div className="flex px-4 gap-2 items-center justify-center">
					<span className={'text-sm text-lime-500 font-fantasy'}>LimeScore : </span>
					{list.map((v, i) => {
						return props.rating > i ? (
							<motion.span key={i} variants={infinityHideShowVariants} custom={i} className={'w-4 h-4 border rounded-xl ' + v}></motion.span>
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
