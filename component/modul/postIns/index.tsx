import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import PostInsMain from "@component/modul/postIns/PostInsMain";
import BasicHeader from "@component/modul/common/BasicHeader";
import BasicFooter from "@component/modul/common/BasicFooter";
import BasicLeftSidebar from "@component/modul/common/BasicLeftSidebar";
import BasicRightSidebar from "@component/modul/common/BasicRightSidebar";
import {tokenRefreshV1, TokenType} from "@api/auth";

const Index = () => {
	let dispatch = useDispatch()
	let router = useRouter()

	return (
		<>
			<div className={'overflow-hidden'}>
				<BasicHeader></BasicHeader>
				<div className="flex text-black dark:text-white">
					<BasicLeftSidebar></BasicLeftSidebar>
					<BasicRightSidebar></BasicRightSidebar>
					<PostInsMain></PostInsMain>
				</div>
				<BasicFooter></BasicFooter>
			</div>
		</>
	)
}

export default Index
