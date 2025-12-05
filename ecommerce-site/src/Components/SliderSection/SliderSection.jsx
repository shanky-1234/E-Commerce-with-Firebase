import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import ProductCard from '../ProductCard/ProductCard';
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";


import { Pagination, Navigation} from 'swiper/modules';
import Button from '../Button/Button';


function SliderSection({children, slidesPerView}) {
  return (
    <div className='mt-6'>
        <div className='w-full'>
    <Swiper
    slidesPerView={slidesPerView}
    spaceBetween={20}
    navigation={{
        nextEl:'.swiper-button-next-custom',
        prevEl:'.swiper-button-prev-custom'
    }}
    breakpoints={{
        320: {
          slidesPerView: 1,
        },
        640: {
          slidesPerView: 2,
        },
        768: {
          slidesPerView: 3,
        },
        1024: {
          slidesPerView: 4,
        },
      }}
    pagination={{
      clickable: true,
    }}
    modules={[Navigation]}
    className="mySwiper"
  >
    {children}
  
    </Swiper>
    
    <div className=' top-40 z-10 right-10 w-full hidden md:block'>
    <div className='w-full flex justify-center gap-4 mt-2'>
        <Button label={<FaChevronLeft />}  className='swiper-button-prev-custom bg-red-500 rounded-full text-white hover:scale-110 transition-all duration-500'/>
        <Button label={<FaChevronRight />} className='swiper-button-next-custom bg-red-500 rounded-full text-white hover:scale-110 transition-all duration-500'/>
    </div>
    </div>
    </div>
    </div>
  )
}

export default SliderSection