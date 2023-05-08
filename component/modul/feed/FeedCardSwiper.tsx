import React, { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Scrollbar, Lazy } from 'swiper'
import { FeedPictureType } from 'api/feed'
import Image from 'next/image'

type PropsType = {
	data: FeedPictureType[]
}

const FeedCardSwiper = (props: PropsType) => {
	const [isLoading, setIsLoading] = useState(true)
	return (
		<>
			<div className="h-full py-4 pt-4">
				{props.data.length > 0 && (
					<Swiper
						scrollbar={{
							hide: true,
						}}
						className={'flex h-48 lg:h-64 xl:h-96'}
						modules={[Scrollbar, Lazy]}
						effect={'coverflow'}
						centeredSlides={true}
						slidesPerView={1.2}
						grabCursor={true}
					>
						{props.data.map((v, i, a) => {
							return (
								<SwiperSlide key={v.feedPictureId}>
									{/*<img*/}
									{/*	className="h-full w-full rounded swiper-lazy"*/}
									{/*	src={process.env.NEXT_PUBLIC_API_SERVER_URL + 'api/image/show/' + v.feedPictureContent}*/}
									{/*	loading={'lazy'}*/}
									{/*	onLoad={() => {*/}
									{/*		setIsLoading(false)*/}
									{/*	}}*/}
									{/*/>*/}
									{isLoading && <div className="swiper-lazy-preloader swiper-lazy-preloader-white"></div>}
									<Image
										src={process.env.NEXT_PUBLIC_File_SERVER_URL + '/file/image/show/' + v.feedPictureContent}
										className="swiper-lazy"
										alt={''}
										fill={true}
										loading={'lazy'}
										onLoadingComplete={() => {
											setIsLoading(false)
										}}
									></Image>
								</SwiperSlide>
							)
						})}
					</Swiper>
				)}
			</div>
		</>
	)
}

export default FeedCardSwiper
