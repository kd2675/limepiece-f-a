import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectCoverflow } from 'swiper'
import { useMainCardQuery } from '../../../query/main'
import { PostPicture } from '@api/main'

type PropsType = {
	data: PostPicture[]
}

const MainCardSwiper = (props: PropsType) => {
	return (
		<>
			<div className="pt-4 py-4 h-full">
				<div
					className="flex justify-between gap-1 mb-1"
					onClick={(e) => {
						e.stopPropagation()
					}}
				>
					<Swiper
						modules={[Autoplay, EffectCoverflow]}
						spaceBetween={-60}
						effect={'coverflow'}
						centeredSlides={true}
						slidesPerView={2.5}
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
						<SwiperSlide>
							<img className="h-full w-full rounded" src="https://images.pexels.com/photos/2457278/pexels-photo-2457278.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" />
						</SwiperSlide>
						<SwiperSlide>
							<img className="h-full rounded" src="https://images.pexels.com/photos/2457278/pexels-photo-2457278.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" />
						</SwiperSlide>
						<SwiperSlide>
							<img className="max-w-full h-100 rounded" src="https://images.pexels.com/photos/327331/pexels-photo-327331.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" />
						</SwiperSlide>
						<SwiperSlide>
							<img className="h-full w-full rounded" src="https://images.pexels.com/photos/1343537/pexels-photo-1343537.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" />
						</SwiperSlide>
					</Swiper>
				</div>
			</div>
		</>
	)
}

export default MainCardSwiper
