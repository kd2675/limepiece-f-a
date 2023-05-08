import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import BasicLayout from '@component/modul/common/layout/BasicLayout'
import { useDispatch } from 'react-redux'
import { useInView } from 'react-intersection-observer'
import { useSelFeedListInfiniteQuery } from 'query/feed'
import { useSelSiteVisitCntQuery } from '@query/site'
import FeedGoFeedInsCard from '@component/modul/feed/FeedGoInsCard'
import FeedPplCard from '@component/modul/feed/FeedPplCard'
import FeedCardA from '@component/modul/feed/FeedCardA'

const Index = () => {
	let router = useRouter()
	let dispatch = useDispatch()

	const [cateSlct, setCateSlct] = useState(1)
	const [ref, inView] = useInView()
	//리스트 데이터
	const { data, fetchNextPage, hasNextPage } = useSelFeedListInfiniteQuery(cateSlct)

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
				<div id="main-content" className="relative h-full w-full bg-gray-100 dark:bg-gray-500">
					<div className="mt-16 box-border px-4 lg:ml-96 xl:mx-96">
						<FeedGoFeedInsCard></FeedGoFeedInsCard>
						{!selSiteVisitCntQuery.isLoading ? <FeedPplCard title={'이번달의 방문자 수'} content={String(selSiteVisitCntQuery.data)}></FeedPplCard> : <></>}

						{data && (
							<div className={'relative'}>
								{data?.pages.map((v, index, array) => (
									<div key={index}>
										{v.data.map((s, index, array) => (
											<div key={index}>
												{/*<MainCard {...s}></MainCard>*/}
												<FeedCardA {...s}></FeedCardA>
												{/*<MainCardB {...s}></MainCardB>*/}
												{/*<MainCardC {...s}></MainCardC>*/}
											</div>
										))}
									</div>
								))}
								{/*인피니티 스크롤 옵저버*/}
								<div ref={ref} style={{ position: 'absolute', bottom: '100px' }}></div>
							</div>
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
