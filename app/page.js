import Card from "@/ui/card";
import Carosel from "@/ui/carosel";
import Chunkarray from "@/utils/chunc-array";
import { lt } from "lodash";
import Image from "next/image";

export default function Home() {
  const cardData = [
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی ایسر Aspire 3",
      price: 66768500,
      oldPrice: "۸۴٬۰۹۳٬۹۰۰",
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی ایسر Aspire 3",
      price: 66768500,
      oldPrice: "۸۴٬۰۹۳٬۹۰۰",
      discount: 20,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی ایسر Aspire 3",
      price: 66768500,
      oldPrice: "۸۴٬۰۹۳٬۹۰۰",
      discount: 20,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی ایسر Aspire 3",
      price: 66768500,
      oldPrice: "۸۴٬۰۹۳٬۹۰۰",
      discount: 20,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی ایسر Aspire 3",
      price: 66768500,
      oldPrice: "۸۴٬۰۹۳٬۹۰۰",
      discount: 20,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title:
        "لپ‌تاپ ۱۵.۶ اینچی ایسر Aspire 3یییییییییییییییییییییییییییییییییییییییییففففففففففففففففففففففففففففففففف",
      price: 66768500,
      oldPrice: "۸۴٬۰۹۳٬۹۰۰",
      discount: 20,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی ایسر Aspire 3",
      price: 66768500,
      oldPrice: "۸۴٬۰۹۳٬۹۰۰",
      discount: 20,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی ایسر Aspire 3",
      price: 66768500,
      oldPrice: "۸۴٬۰۹۳٬۹۰۰",
      discount: 20,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی ایسر Aspire 3",
      price: 66768500,
      oldPrice: "۸۴٬۰۹۳٬۹۰۰",
      discount: 20,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی ایسر Aspire 3",
      price: 66768500,
      oldPrice: "۸۴٬۰۹۳٬۹۰۰",
      discount: 20,
    },
  ];
  const categoryData = [
    {
      id: "1",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "2",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
    {
      id: "3",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "4",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
    {
      id: "5",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "6",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
    {
      id: "7",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "8",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
    {
      id: "9",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "10",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
    {
      id: "11",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "12",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },

    {
      id: "13",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "14",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
    {
      id: "15",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "16",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
    {
      id: "17",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "18",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
    {
      id: "19",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "20",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
    {
      id: "21",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "22",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
    {
      id: "23",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/09a98a13c782e12a245930b4515d243b17734a33_1740299441.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "موبایل",
    },
    {
      id: "24",
      img: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
      title: "لپ تاپ",
    },
  ];
  const brandData = [
    {
      id: "1",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "2",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "3",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "4",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "5",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "6",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "7",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "8",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "9",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "10",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "11",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "12",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "13",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "14",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "15",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "16",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "17",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "18",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "19",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "20",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "21",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "22",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
    {
      id: "23",
      img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پریل",
    },
    {
      id: "24",
      img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80",
      title: "پرسیل",
    },
  ];
  return (
    <>
      <div className="bg-[#520408] p-5">
        <Carosel
          navigation={true}
          slidesPerView={"auto"}
          spaceBetween={20}
          slideclassname={"w-fit!"}
        >
          {cardData.map((card) => {
            return (
              <Card
                cardClassname={
                  "w-[240px] h-[380px] bg-white pb-[20px] px-[10px] rounded-[5px] shadow-sm"
                }
                width={180}
                height={180}
                alt={card.title}
                key={card.title}
                src={card.image}
                title={card.title}
                discount={card.discount}
                price={card.price}
                titleClassname={
                  "line-clamp-1  text-sm text-[#000002] text-[13px] w-[180px]  px-[10px] h-10 "
                }
              />
            );
          })}
        </Carosel>
      </div>
      <div className="flex gap-5 mt-12.5 ">
        <Carosel
          navigation={true}
          slidesPerView={"auto"}
          spaceBetween={20}
          slideclassname={"w-fit!"}
        >
          {Chunkarray(categoryData, 2).map((item) => {
            return (
              <div key={item[0].id} className="w-42.5 h-82  ">
                <Card
                  cardClassname={
                    "w-[100px] h-[134px] flex flex-col item-center justify-center"
                  }
                  key={item[0].id}
                  src={item[0].img}
                  title={item[0].title}
                  width={100}
                  height={100}
                  alt={item[0].title}
                />
                <Card
                  cardClassname={"w-[100px] h-[134px] "}
                  key={item[1].id}
                  src={item[1].img}
                  title={item[1].title}
                  width={100}
                  height={100}
                  alt={item[1].title}
                />
              </div>
            );
          })}
        </Carosel>
      </div>
      <div>
        <Carosel slidesPerView={"auto"} slideclassname={"w-fit!"}>
          {brandData.map((item) => {
            return (
                <Card
                  key={item.id}
                  alt={item.title}
                  src={item.img}
                  height={110}
                  width={110}
                  cardClassname={
                    "w-[90px] h-[124px] shadow-lg rounded-[12px] border-t-[0.5px] border-gray-200 lg:border-s-1 lg:border-gray-200 lg:h-[110px] lg:w-[110px] items-center  mx-[5px] lg:shadow-none lg:border-0"
                  }
                  imgClassname={"w-[78px] h-[78px] lg:w-[110px] lg:h-[110px] "}
                  title={item.title}
                  titleClassname={
                    "w-[88px] h-[18px] flex justify-center items-center text-sm border-t-1 border-gray-300 font-[600] lg:hidden lg:text-gray-600  px-[8px]"
                  }
                  
                />
            );
          })}
        </Carosel>
      </div>
    </>
  );
}
