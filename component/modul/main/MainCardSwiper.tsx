import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Scrollbar, EffectCoverflow, Lazy } from 'swiper'
import { PostPictureType } from '@api/main'
import Image from 'next/image'

type PropsType = {
	data: PostPictureType[]
}

const MainCardSwiper = (props: PropsType) => {
	const [isLoading, setIsLoading] = useState(true)
	return (
		<>
			<div className="pt-4 py-4 h-full">
				<div className="">
					{props.data.length > 0 && (
						<Swiper
							scrollbar={{
								hide: true,
							}}
							className={'flex h-48 lg:h-64 xl:h-96'}
							modules={[Scrollbar, EffectCoverflow, Lazy]}
							spaceBetween={-60}
							effect={'coverflow'}
							centeredSlides={true}
							slidesPerView={1.2}
							grabCursor={true}
							coverflowEffect={{
								rotate: 50,
								stretch: 0,
								depth: 100,
								modifier: 1,
								slideShadows: true,
							}}
						>
							{props.data.map((v, i, a) => {
								return (
									<SwiperSlide key={v.postPictureId}>
										{/*<img*/}
										{/*	className="h-full w-full rounded swiper-lazy"*/}
										{/*	src={process.env.NEXT_PUBLIC_API_SERVER_URL + 'api/image/show/' + v.postPictureContent}*/}
										{/*	loading={'lazy'}*/}
										{/*	onLoad={() => {*/}
										{/*		setIsLoading(false)*/}
										{/*	}}*/}
										{/*/>*/}
										<Image
											src={process.env.NEXT_PUBLIC_API_SERVER_URL + 'api/image/show/' + v.postPictureContent}
											className="swiper-lazy"
											alt={''}
											fill={true}
											loading={'lazy'}
											onLoadingComplete={() => {
												setIsLoading(false)
											}}
										></Image>
										{isLoading && <div className="swiper-lazy-preloader swiper-lazy-preloader-white"></div>}
									</SwiperSlide>
								)
							})}
						</Swiper>
					)}
				</div>
			</div>
		</>
	)
}

export default MainCardSwiper
