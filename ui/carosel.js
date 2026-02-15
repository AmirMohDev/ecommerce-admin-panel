"use client";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
export default function Carosel({
  slidesPerView,
  spaceBetween,
  navigation,
  pagination,
  slideclassname,
  children,
}) {
  return (
    <Swiper
      modules={[Navigation, Pagination, A11y]}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      navigation={navigation}
      pagination={pagination}
      
      //   onSlideChange={() => console.log("slide change")}
    >
      {children.map((el) => {
        return <SwiperSlide className={`${slideclassname}`}>{el}</SwiperSlide>;
      })}
    </Swiper>
  );
}
