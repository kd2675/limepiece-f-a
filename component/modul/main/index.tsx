import React from 'react'
import LeftSidebar from '@component/modul/main/LeftSidebar'
import RightSidebar from '@component/modul/main/RightSidebar'
import Header from '@component/modul/main/Header'
import Footer from '@component/modul/main/Footer'
import Main from '@component/modul/main/Main'

const Index = () => {

	return (
		<>
			<Header></Header>
			<div className="flex overflow-hidden bg-gray-50">
				<LeftSidebar></LeftSidebar>
				<RightSidebar></RightSidebar>
				<Main></Main>
			</div>
			<Footer></Footer>
		</>
	)
}

export default Index
