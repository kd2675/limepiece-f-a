import React, { useEffect, useState } from 'react'
import MainPplCard from '@component/modul/main/MainPplCard'
import MainCard from '@component/modul/main/MainCard'
import MainPplLargeCard from '@component/modul/main/MainPplLargeCard'
import MainCategory from '@component/modul/main/MainCategory'

import { useInView } from 'react-intersection-observer'
import { useMainInfiniteQuery } from '../../../query/main'
import MainPostInsCard from '@component/modul/main/MainPostInsCard'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'

const Main = () => {
	let router = useRouter()
	let dispatch = useDispatch()

	const [cateSlct, setCateSlct] = useState(1)
	const [ref, inView] = useInView()
	//리스트 데이터
	const { data, fetchNextPage, hasNextPage } = useMainInfiniteQuery(cateSlct)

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
			<div id="main-content" className="h-full w-full bg-gray-50 relative overflow-y-auto lg:mx-96 mt-16">
				<MainCategory></MainCategory>
				<main>
					<div className="pt-12 px-4">
						<div className="w-full box-border max-w-7xl mt-4 sm:columns-1">
							<MainPostInsCard
								title={'글쓰기'}
								content={'글을써보세요!'}
								subTitle={'good'}
								btnText={'글쓰기'}
								onClick={() => {
									router.push('/postIns')
								}}
							></MainPostInsCard>
							<MainPplCard></MainPplCard>
							<MainCard></MainCard>
							<MainCard></MainCard>
							<MainCard></MainCard>
						</div>
						<MainPplLargeCard></MainPplLargeCard>
					</div>
				</main>
			</div>
		</>
	)
}

export default Main
