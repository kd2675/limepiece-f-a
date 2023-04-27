import React, { useEffect, useState } from 'react'
import { PostType } from '@api/post'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { useInView } from 'react-intersection-observer'
import PostCardSwiper from '@component/modul/post/PostCardSwiper'
import BasicImageLoading from '@component/modul/common/loading/BasicImageLoading'

type PropsType = PostType

const PostCardC = (props: PropsType) => {
	let router = useRouter()
	let dispatch = useDispatch()
	const [isView, setIsView] = useState<boolean>(false)
	const [ref, inView] = useInView()
	useEffect(() => {
		if (inView) {
			if (!isView) {
				setIsView(true)
			}
		}
	}, [inView])
	return (
		<>
			<div ref={ref} className="mx-auto  flex w-full flex-row items-center justify-center rounded-lg bg-[#FFFBFB] py-8 shadow-xl">
				<div className="flex w-3/4 flex-col space-x-0 md:w-5/6 md:flex-row md:space-x-8">
					{props.postPictureDTOList.length > 0 && (
						<div className="w-full items-center   justify-center md:w-2/5">
							{inView || isView ? <PostCardSwiper data={props.postPictureDTOList}></PostCardSwiper> : <BasicImageLoading></BasicImageLoading>}
						</div>
					)}
					<div className="flex  w-full flex-col items-center justify-center space-y-4">
						<div className="flex flex-col justify-center">
							<h1 className="text-center text-2xl font-bold text-gray-900 md:text-left">Justine Howell</h1>
							<p className="inline w-full text-base font-normal leading-6 text-gray-700">UX Researcher, Co-host of the Interesting Design podcast and a proud mother of three children</p>
						</div>
						<ul className="flex  flex-col justify-center space-y-4 space-x-0 text-left md:flex-row md:space-y-0 md:space-x-4">
							<li className="text-sm">
								<i className="iconoir-pin-alt mr-2"></i>NYC
							</li>
							<li className="text-sm">
								<i className="iconoir-calendar mr-2"></i>Member since 2019
							</li>
						</ul>

						<ul className="mb-4 flex w-full flex-row justify-center space-x-4">
							<li className="text-sm text-gray-800">
								<strong className="text-gray-900">10.9k</strong> Followers
							</li>
							<li className="text-sm text-gray-800">
								<strong className="text-gray-900">100</strong> Following
							</li>
						</ul>
						<button className="text-hover w-full rounded-sm bg-purple-700 p-2 text-white shadow-md shadow-purple-900 transition-colors hover:bg-purple-800">Follow</button>
					</div>
				</div>
			</div>
		</>
	)
}

export default PostCardC
