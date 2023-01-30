import React, {useEffect, useState} from 'react'
import LeftSidebar from '@component/modul/main/LeftSidebar'
import RightSidebar from '@component/modul/main/RightSidebar'
import Header from '@component/modul/main/Header'
import Footer from '@component/modul/main/Footer'
import Main from '@component/modul/main/Main'
import PostIns from '@component/modul/postIns'
import { useSelector } from 'react-redux'
import { RootState } from '@redux/store/store'
import Detail from "@component/modul/detail";
import {useRouter} from "next/router";

const Index = () => {
	let router = useRouter();

	return (
		<div className={'overflow-hidden'}>
			<Header></Header>
			<div className="flex text-black dark:text-white">
				<LeftSidebar></LeftSidebar>
				<RightSidebar></RightSidebar>
				<Main></Main>
			</div>
			<Footer></Footer>
		</div>
	)
}

export default Index
