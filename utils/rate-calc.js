export default function Ratecalc(price, rate) {
  const discount = (price + rate) / 100;
  const finalPrice = price - discount;
  return finalPrice;
}
