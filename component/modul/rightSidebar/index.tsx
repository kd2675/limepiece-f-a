import React, { useState } from 'react'
import BasicLRBar from '@component/modul/rightSidebar/BasicLRBar'
import BasicRightSidebarA from '@component/modul/rightSidebar/BasicRightSidebarA'
import BasicRightSidebarB from '@component/modul/rightSidebar/BasicRightSidebarB'
import BasicRightSidebarC from '@component/modul/rightSidebar/BasicRightSidebarC'
import { AnimatePresence, motion } from 'framer-motion'
import {rightSidebarVariants} from "@motion/BasicVariants";
import {useSelector} from "react-redux";
import {RootState} from "@redux/store/store";
import TestLoginForm from "@component/modul/common/TestLoginForm";

const Index = () => {
	const [state, setState] = useState<number>(0)
	const userInfo = useSelector((state:RootState) => state.auth.userInfo);

	const setPrevState = () => {
		if (state == 0) {
			setState(2)
		} else {
			setState((v) => v - 1)
		}
	}

	const setNextState = () => {
		if (state == 2) {
			setState(0)
		} else {
			setState((v) => v + 1)
		}
	}

	return (
		<>
			<aside
				id="rightSidebar"
				className="fixed hidden bg-gray-50 dark:bg-black mt-10 z-20 h-full top-0 right-0 xl:flex lg:hidden flex-shrink-0 flex-col w-96 transition-width duration-75"
				aria-label="Sidebar"
			>
				<div className="relative flex-1 flex flex-col min-h-0 border-l border-gray-200 dark:border-gray-600 pt-0">
					<div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
						<div className="flex-1 px-3">
							<BasicLRBar setPrevState={setPrevState} setNextState={setNextState}></BasicLRBar>
							<AnimatePresence mode={'wait'} initial={false}>
								<motion.div key={state} variants={rightSidebarVariants} initial="hidden" animate="visible" exit="hidden">
									{(state == 0 && userInfo) && <BasicRightSidebarA {...userInfo}></BasicRightSidebarA>}
									{(state == 0 && !userInfo) && <TestLoginForm></TestLoginForm>}
									{(state == 1 && userInfo) && <BasicRightSidebarB></BasicRightSidebarB>}
									{(state == 2 && userInfo) && <BasicRightSidebarC></BasicRightSidebarC>}
								</motion.div>
							</AnimatePresence>
						</div>
					</div>
				</div>
			</aside>
		</>
	)
}

export default Index
