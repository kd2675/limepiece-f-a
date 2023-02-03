import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectCoverflow } from 'swiper'
import { PostPicture } from '@api/main'

type PropsType = {
	data: PostPicture[]
}

const MainCardSwiper = (props: PropsType) => {
	return (
		<>
			<div className="pt-4 py-4 h-full">
				<div
					className=""
					onClick={(e) => {
						e.stopPropagation()
					}}
				>
					{props.data.length > 0 && <Swiper
						className={'flex h-28 md:h-48 lg:h-64 xl:h-96'}
						modules={[Autoplay, EffectCoverflow]}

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
						autoplay={{
							delay: 2500,
							disableOnInteraction: true,
						}}
					>
						{props.data.map((v, i, a) => {
							return (
								<SwiperSlide key={v.postPictureId}>
									<img className="h-full rounded" src={process.env.NEXT_PUBLIC_API_SERVER_URL+ 'api/image/show/' + v.postPictureContent} />
								</SwiperSlide>
							)
						})}
					</Swiper>}

				</div>
			</div>
		</>
	)
}

export default MainCardSwiper
