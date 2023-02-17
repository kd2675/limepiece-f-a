import React, {useEffect} from 'react'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import DetailMain from "@component/modul/detail/DetailMain";
import BasicHeader from "@component/modul/common/BasicHeader";
import BasicLeftSidebar from "@component/modul/common/BasicLeftSidebar";
import BasicRightSidebar from "@component/modul/common/BasicRightSidebar";
import BasicFooterLogo from "@component/modul/common/BasicFooterLogo";
import BasicFooter from "@component/modul/common/BasicFooter";

const Index = () => {
	const router = useRouter()
	const dispatch = useDispatch()

	return (
		<>
            <div className={'overflow-hidden h-full'}>
                <BasicHeader></BasicHeader>
                <div className="flex text-black dark:text-white h-full">
                    <BasicLeftSidebar></BasicLeftSidebar>
                    <BasicRightSidebar></BasicRightSidebar>
                    <DetailMain></DetailMain>
                </div>
                <BasicFooterLogo></BasicFooterLogo>
                <BasicFooter></BasicFooter>
            </div>
		</>
	)
}

export default Index
