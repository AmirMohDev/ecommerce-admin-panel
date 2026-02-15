import Ratecalc from "@/utils/rate-calc";
import Image from "next/image";

export default function Card({
  src,
  width,
  height,
  alt,
  title,
  price,
  cardClassname,
  titleClassname,
  discount,
  imgClassname,
  noTitle,
  oldPrice
}) {
 let newPrice = 0
  discount &&( newPrice = Ratecalc(price,discount))
  return (
    <article
      className={`${cardClassname} flex flex-col justify-around  overflow-hidden`}
    >
      <div className="flex justify-center">
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          className={`object-contain ${imgClassname}`}
        />
      </div>

      <section className="mt-2">
        {title && !noTitle ? <h2 className={titleClassname}>{title}</h2> : null}
        <div className="flex flex-col items-end mt-3 gap-1 ">
          <div className="flex w-full justify-between items-center mt-4 gap-7.5">
            {discount && (
              <div className="flex w-full justify-between items-center mt-4 gap-7.5">
                <div className="bg-[#A2191F] text-white text-[11px] font-bold rounded-md text-center  w-11.5 p-1!">
                  {discount && <h4>{discount}%</h4>}
                </div>
                <div>
                  {price && (
                    <div className="flex items-center gap-1">
                      <span className="text-[14px] font-bold text-gray-800">
                        {newPrice}
                      </span>
                      <span className="text-[10px] ">تومان</span>
                    </div>
                  )}
                    <div className="text-[13px] text-gray-400 line-through ml-auto pr-1 text-left w-full">
                     {price}
                    </div>
                </div>
              </div>
            )}
          </div>
          <div>
            {!discount && price && (
              <div className="flex items-center gap-1">
                <span className="text-[14px] font-bold text-gray-800">
                  {price}
                </span>
                <span className="text-[10px] ">تومان</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
