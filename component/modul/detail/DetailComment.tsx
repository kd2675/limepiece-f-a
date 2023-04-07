import React, { useEffect } from 'react'
import BasicComment from '@component/modul/common/BasicComment'
import { usePostCommentInfinityQuery } from '@query/detail'
import { useInView } from 'react-intersection-observer'

type PropsType = {
	postId: number
}

const DetailComment = (props: PropsType) => {
	const [ref, inView] = useInView()

	const { data, fetchNextPage, hasNextPage } = usePostCommentInfinityQuery(props.postId)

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
			{data && (
				<>
					<div className="w-full rounded-xl border border-gray-200 bg-white py-4 px-2 shadow-md shadow-gray-100">
						<div className="flex items-center justify-between px-2 text-base font-medium text-gray-700">
							{data?.pages.map((v, index, array) => (
								<div key={index}>
									{v.data.map((s, index, array) => (
										<div key={index}>
											<BasicComment {...s}></BasicComment>
										</div>
									))}
								</div>
							))}
						</div>
					</div>
					<div className={'mb-20'}></div>
					{/*인피니티 스크롤 옵저버*/}
					<div ref={ref} style={{ position: 'absolute', bottom: '100px' }}></div>
				</>
			)}
		</>
	)
}

export default DetailComment
