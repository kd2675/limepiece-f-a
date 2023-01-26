import React from 'react'
import LeftSidebar from '@component/modul/main/LeftSidebar'
import RightSidebar from '@component/modul/main/RightSidebar'
import Header from '@component/modul/main/Header'
import Footer from '@component/modul/main/Footer'
import Main from '@component/modul/main/Main'

const Index = () => {

	return (
		<div className={''}>
			<Header></Header>
			<div className="flex overflow-hidden text-black dark:text-white">
				<LeftSidebar></LeftSidebar>
				<RightSidebar></RightSidebar>
				<Main></Main>
			</div>
			<Footer></Footer>
		</div>
	)
}

export default Index
