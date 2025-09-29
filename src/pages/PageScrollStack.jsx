import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Mousewheel, Pagination } from "swiper/modules";

function PageScrollStack() {
  return (
    <div className="w-full h-[calc(130vh-0vw)] mt-[10vw]">
      <h1 className="flex justify-center items-center text-[20px] mb-4">
        VOIR TOUS LES PROJECTS
      </h1>

      <Swiper
        direction="vertical"
        slidesPerView={1}
        spaceBetween={30}
        mousewheel={true}
        modules={[Mousewheel, Pagination]} 
        className="w-full h-full"
      >
        <SwiperSlide className="relative w-full h-full rounded-t-4xl">
          <img
            src="/img4.jpg"
            alt="Lamajeure"
            className="w-full h-full object-cover rounded-t-4xl"
          />
          <h1 className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-[font2] text-7xl font-bold drop-shadow-lg">
            Lamajeure
          </h1>
        </SwiperSlide>

        <SwiperSlide className="relative w-full h-full rounded-t-4xl">
          <img
            src="/img7.jpg"
            alt="Crisis24"
            className="w-full h-full object-cover rounded-t-4xl"
          />
          <h1 className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 font-[font2] text-white text-7xl font-bold drop-shadow-lg">
            Crisis24
          </h1>
        </SwiperSlide>

        <SwiperSlide className="relative w-full h-full rounded-t-4xl">
          <img
            src="/img8.jpg"
            alt="Fruite"
            className="w-full h-full object-cover rounded-t-4xl"
          />
          <h1 className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 font-[font2] text-white text-7xl font-bold drop-shadow-lg">
            Fruite
          </h1>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default PageScrollStack;
