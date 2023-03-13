import React, {useEffect, useState} from 'react'
import { useRouter } from 'next/router'
import BasicLayout from '@component/modul/common/BasicLayout'
import {useDispatch} from "react-redux";
import {useInView} from "react-intersection-observer";
import {useSelPostListInfiniteQuery} from "@query/post";
import {useSelSiteVisitCntQuery} from "@query/site";
import PostPostInsCard from "@component/modul/post/PostPostInsCard";
import PostPplCard from "@component/modul/post/PostPplCard";
import PostCardA from "@component/modul/post/PostCardA";

const Index = () => {
	let router = useRouter()
	let dispatch = useDispatch()

	const [cateSlct, setCateSlct] = useState(1)
	const [ref, inView] = useInView()
	//리스트 데이터
	const { data, fetchNextPage, hasNextPage } = useSelPostListInfiniteQuery(cateSlct)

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
				<div id="main-content" className="bg-gray-100 dark:bg-gray-500 h-full w-full relative  overflow-y-auto ">
						<div className="xl:mx-96 lg:ml-96 px-4 h-[92vh] mt-16 box-border ">
							<PostPostInsCard></PostPostInsCard>
							{selSiteVisitCntQuery ? <PostPplCard title={'이번달의 방문자 수'} content={String(selSiteVisitCntQuery.data)}></PostPplCard> : <></>}

							{data && (
								<>
									{data?.pages.map((v, index, array) => (
										<div key={index}>
											{v.data.map((s, index, array) => (
												<div key={index}>
													{/*<MainCard {...s}></MainCard>*/}
													<PostCardA {...s}></PostCardA>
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
			</BasicLayout>
		</>
	)
}

export default Index
