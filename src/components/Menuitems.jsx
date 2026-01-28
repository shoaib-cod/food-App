import React from 'react'
import { menu_list } from '../assets/assets'
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
function Menuitems() {
    const [clickitem, setclickitem] = React.useState('')
    console.log(clickitem);

    return (
        <div className='flex justify-center h-65 items-center' >
            <div className='flex flex-col  gap-3  h-55 w-6xl ' >
                <h1 className='text-[#262626] font-bold text-2xl'> Explore your menu</h1>
                <p>choose from a diverse menu featuring a delectable array</p>
                <div className='flex h-55  justify-between  text-center gap-8    '>


                    <Swiper
                        // install Swiper modules
                        modules={[Navigation, Pagination, Scrollbar, A11y]}
                        spaceBetween={50}
                        slidesPerView={6}
                        navigation
                        pagination={{ clickable: true }}
                        scrollbar={{ draggable: true }}
                        onSwiper={(swiper) => console.log(swiper)}
                        onSlideChange={() => console.log('slide change')}

                    >
                        {
                            menu_list.map((items, index) => (
                                < SwiperSlide onClick={() => { setclickitem(items.menu_name) }} className={``} key={index}>
                                    <img src={items.menu_image} className={`${clickitem === items.menu_name}?" bg-amber-400":" bg-black"  rounded-full`} alt="" />
                                    <p>{items.menu_name}</p>
                                </SwiperSlide>
                            ))
                        }

                        ...
                    </Swiper>

                </div>
            </div>
        </div>
    )
}

export default Menuitems
