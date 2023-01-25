import React, {useEffect, useState} from 'react';
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, EffectCoverflow} from "swiper";
import {useMainCardQuery} from "../../../query/main";

type PropsType = {
    postId: number
}

const MainCardSwiper = (props:PropsType) => {
    const { data } = useMainCardQuery(props.postId)

    return (
        <>
            <div className="pt-4 py-4">
                <div className="flex justify-between gap-1 mb-1">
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
                        <SwiperSlide>
                            <div className={'rounded h-100 w-full'}>
                                <img className="max-w-full h-100 rounded" src="https://images.pexels.com/photos/2457278/pexels-photo-2457278.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" />
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className={'rounded h-100 w-full'}>
                                <img className="max-w-full h-100 rounded" src="https://images.pexels.com/photos/2457278/pexels-photo-2457278.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" />
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className={'rounded h-100 w-full'}>
                                <img className="max-w-full h-100 rounded" src="https://images.pexels.com/photos/327331/pexels-photo-327331.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" />
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className={'rounded h-100 w-full'}>
                                <img className="max-w-full h-100 rounded" src="https://images.pexels.com/photos/1343537/pexels-photo-1343537.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" />
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </>
    );
};

export default MainCardSwiper;