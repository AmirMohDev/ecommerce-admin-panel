import Card from "@/ui/card";
import Carosel from "@/ui/carosel";

export default function products() {
  const cardData = [
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی لنوو IdeaPad 3 مدل 15ITL6",
      price: 48500000,
      oldPrice: "۵۳٬۹۰۰٬۰۰۰",
      discount: 10,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۴ اینچی ایسوس VivoBook R465",
      price: 57200000,
      oldPrice: "۶۱٬۵۰۰٬۰۰۰",
      discount: 7,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی اچ‌پی Pavilion 15",
      price: 73900000,
      oldPrice: "۸۲٬۰۰۰٬۰۰۰",
      discount: 10,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۳.۳ اینچی اپل MacBook Air M1",
      price: 89500000,
      oldPrice: "۹۸٬۰۰۰٬۰۰۰",
      discount: 9,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی ام‌اس‌آی Modern 15",
      price: 66400000,
      oldPrice: "۷۳٬۰۰۰٬۰۰۰",
      discount: 9,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی دل Inspiron 3520",
      price: 52900000,
      oldPrice: "۵۸٬۴۰۰٬۰۰۰",
      discount: 9,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۶ اینچی ایسوس TUF Gaming F15",
      price: 104500000,
      oldPrice: "۱۱۲٬۰۰۰٬۰۰۰",
      discount: 7,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی لنوو Legion 5",
      price: 118000000,
      oldPrice: "۱۲۹٬۰۰۰٬۰۰۰",
      discount: 8,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۴ اینچی ایسر Swift 3",
      price: 68300000,
      oldPrice: "۷۵٬۰۰۰٬۰۰۰",
      discount: 9,
    },
    {
      image:
        "https://dkstatics-public.digikala.com/digikala-products/c18fbf0b87882bf95bb30e71eed9ea0d889ac0f2_1759173926.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      title: "لپ‌تاپ ۱۵.۶ اینچی اچ‌پی Victus 15 Gaming",
      price: 97200000,
      oldPrice: "۱۰۸٬۰۰۰٬۰۰۰",
      discount: 10,
    },
  ];

  return (
    <>
      <div className="flex justify-center">
        <div className="flex flex-wrap justify-start gap-2.5">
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
        </div>
      </div>
    </>
  );
}
