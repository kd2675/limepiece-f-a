import React, {useEffect, useState} from 'react'
import Main from '@component/modul/main/Main'
import {useRouter} from "next/router";
import BasicHeader from "@component/modul/common/BasicHeader";
import BasicFooterLogo from "@component/modul/common/BasicFooterLogo";
import BasicLeftSidebar from "@component/modul/common/BasicLeftSidebar";
import BasicRightSidebar from "@component/modul/common/BasicRightSidebar";
import BasicYg from "@component/modul/common/BasicYG";
import BasicFooter from "@component/modul/common/BasicFooter";

const Index = () => {
	let router = useRouter();

	return (
		<div className={'overflow-hidden'}>
			<BasicHeader></BasicHeader>
			<div className="flex text-black dark:text-white">
				<BasicLeftSidebar></BasicLeftSidebar>
				<BasicRightSidebar></BasicRightSidebar>
				<Main></Main>
			</div>
			<BasicFooterLogo></BasicFooterLogo>
			<BasicFooter></BasicFooter>
		</div>
	)
}

export default Index
