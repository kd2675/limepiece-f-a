import React, { useEffect, useState } from 'react'
import { PostType } from '@api/main'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { useInView } from 'react-intersection-observer'
import MainCardSwiper from '@component/modul/main/MainCardSwiper'
import BasicImageLoading from '@component/modul/common/BasicImageLoading'

type PropsType = PostType

const MainCardC = (props: PropsType) => {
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
			<div ref={ref} className="w-full  py-8 flex flex-row items-center justify-center mx-auto bg-[#FFFBFB] rounded-lg shadow-xl">
				<div className="flex flex-col md:flex-row w-3/4 md:w-5/6 space-x-0 md:space-x-8">
					{props.postPictureEntityList.length > 0 && (
						<div className="w-full md:w-2/5   items-center justify-center">
							{inView || isView ? <MainCardSwiper data={props.postPictureEntityList}></MainCardSwiper> : <BasicImageLoading></BasicImageLoading>}
						</div>
					)}
					<div className="w-full  space-y-4 flex flex-col justify-center items-center">
						<div className="flex flex-col justify-center">
							<h1 className="text-center md:text-left text-2xl font-bold text-gray-900">Justine Howell</h1>
							<p className="inline text-gray-700 font-normal leading-6 w-full text-base">UX Researcher, Co-host of the Interesting Design podcast and a proud mother of three children</p>
						</div>
						<ul className="space-y-4  md:space-y-0 space-x-0 md:space-x-4 flex flex-col md:flex-row text-left justify-center">
							<li className="text-sm">
								<i className="iconoir-pin-alt mr-2"></i>NYC
							</li>
							<li className="text-sm">
								<i className="iconoir-calendar mr-2"></i>Member since 2019
							</li>
						</ul>

						<ul className="space-x-4 flex flex-row justify-center w-full mb-4">
							<li className="text-sm text-gray-800">
								<strong className="text-gray-900">10.9k</strong> Followers
							</li>
							<li className="text-sm text-gray-800">
								<strong className="text-gray-900">100</strong> Following
							</li>
						</ul>
						<button className="transition-colors bg-purple-700 hover:bg-purple-800 p-2 rounded-sm w-full text-white text-hover shadow-md shadow-purple-900">Follow</button>
					</div>
				</div>
			</div>
		</>
	)
}

export default MainCardC
