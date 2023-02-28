import React, {useEffect, useState} from 'react'
import { useRouter } from 'next/router'
import BasicLayout from '@component/modul/common/BasicLayout'
import {useDispatch} from "react-redux";
import {useInView} from "react-intersection-observer";
import {useSelMainInfiniteQuery} from "@query/main";
import {useSelSiteVisitCntQuery} from "@query/site";
import MainPostInsCard from "@component/modul/main/MainPostInsCard";
import MainPplCard from "@component/modul/main/MainPplCard";
import MainCardA from "@component/modul/main/MainCardA";

const Index = () => {
	let router = useRouter()
	let dispatch = useDispatch()

	const [cateSlct, setCateSlct] = useState(1)
	const [ref, inView] = useInView()
	//리스트 데이터
	const { data, fetchNextPage, hasNextPage } = useSelMainInfiniteQuery(cateSlct)

	const selSiteVisitCntQuery = useSelSiteVisitCntQuery()

	//인피니티 스크롤
	useEffect(() => {
		if (inView && hasNextPage) {
			fetchNextPage()
				.then(() => {})
				.catch(() => {
					console.log('error')
				})
		}
	}, [inView])

	return (
		<>
			<BasicLayout>
				<div id="main-content" className="bg-gray-100 dark:bg-gray-500 h-full w-full relative overflow-y-auto xl:mx-96 lg:ml-96 lg:mr-0 mt-2">
					<div className="pt-12 px-4">
						<div className="w-full box-border max-w-7xl mt-4 sm:columns-1">
							<MainPostInsCard></MainPostInsCard>
							{selSiteVisitCntQuery ? <MainPplCard title={'오늘의 방문자 수'} content={String(selSiteVisitCntQuery.data)}></MainPplCard> : <></>}

							{data && (
								<>
									{data?.pages.map((v, index, array) => (
										<div key={index}>
											{v.data.map((s, index, array) => (
												<div key={index}>
													{/*<MainCard {...s}></MainCard>*/}
													<MainCardA {...s}></MainCardA>
													{/*<MainCardB {...s}></MainCardB>*/}
													{/*<MainCardC {...s}></MainCardC>*/}
												</div>
											))}
										</div>
									))}
									<div className={'mb-20'}></div>
									{/*인피니티 스크롤 옵저버*/}
									<div ref={ref} style={{ position: 'absolute', bottom: '100px' }}></div>
								</>
							)}
							{/*<MainPplCard></MainPplCard>*/}
							{/*<MainPplLargeCard></MainPplLargeCard>*/}
						</div>
					</div>
				</div>
			</BasicLayout>
		</>
	)
}

export default Index
