import React, { useEffect } from 'react'
import BasicComment from '@component/modul/common/BasicComment'
import { useFeedCommentInfinityQuery } from '@query/detail'
import { useInView } from 'react-intersection-observer'

type PropsType = {
	feedId: number
}

const FeedDetailComment = (props: PropsType) => {
	const [ref, inView] = useInView()

	const { data, fetchNextPage, hasNextPage } = useFeedCommentInfinityQuery(props.feedId)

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
			{data && data?.pages[0].data.length > 0 && (
				<div className="h-max-[400px] w-full overflow-y-auto rounded-xl border border-gray-200 bg-white px-4 py-2 shadow-md shadow-gray-100">
					{data?.pages.map((v, index, array) => (
						<div key={index}>
							{v.data.map((s, index, array) => (
								<div key={index}>
									<BasicComment {...s}></BasicComment>
								</div>
							))}
						</div>
					))}
					{/*인피니티 스크롤 옵저버*/}
					<div ref={ref} style={{ position: 'relative', bottom: '10px' }}></div>
				</div>
			)}
		</>
	)
}

export default FeedDetailComment
