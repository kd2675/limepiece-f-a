import React, { useEffect, useState } from 'react'
import BasicComment from '@component/modul/common/BasicComment'
import { PostCommentType } from '@api/detail'
import { useSelPostListInfiniteQuery } from '@query/post'
import { usePostCommentInfinityQuery } from '@query/detail'
import { useInView } from 'react-intersection-observer'
import PostCardA from '@component/modul/post/PostCardA'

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
					{data?.pages.map((v, index, array) => (
						<div key={index}>
							{v.data.map((s, index, array) => (
								<div key={index}>
									<BasicComment {...s}></BasicComment>
								</div>
							))}
						</div>
					))}
					<div className={'mb-20'}></div>
					{/*인피니티 스크롤 옵저버*/}
					<div ref={ref} style={{ position: 'absolute', bottom: '100px' }}></div>
				</>
			)}
		</>
	)
}

export default DetailComment
