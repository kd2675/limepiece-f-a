import React, {useEffect, useState} from 'react'
import LeftSidebar from '@component/modul/main/LeftSidebar'
import RightSidebar from '@component/modul/main/RightSidebar'
import Header from '@component/modul/main/Header'
import Footer from '@component/modul/main/Footer'
import Main from '@component/modul/main/Main'
import PostIns from '@component/modul/postIns'
import { useSelector } from 'react-redux'
import { RootState } from '@redux/store/store'
import Detail from "@component/modul/main/detail";
import {useRouter} from "next/router";

const Index = () => {
	let select = useSelector((state: RootState) => state.main.select)
	let [state, setState] = useState<number>(1);
	let router = useRouter();

	useEffect(()=>{
		if (router.query.select) {
			select = Number(router.query.select);
			setState(select);
		} else {
			setState(1);
		}
	}, [router])

	return (
		<div className={'overflow-hidden'}>
			<Header></Header>
			<div className="flex text-black dark:text-white">
				<LeftSidebar></LeftSidebar>
				<RightSidebar></RightSidebar>
				{state === 1 && <Main></Main>}
				{state === 2 && <PostIns></PostIns>}
				{select === 1000 && <Detail></Detail>}
			</div>
			<Footer></Footer>
		</div>
	)
}

export default Index
