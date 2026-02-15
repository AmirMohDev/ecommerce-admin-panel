import {
  Menu,
  Search,
  ShoppingCart,
  Clock,
  Gift,
  Building2,
  CreditCard,
  Gem,
  Store,
} from "lucide-react";

export default function Header() {
  return (
    <header className="w-full border-b bg-white">
      {/* ===== Top Row ===== */}
      <div className="flex items-center justify-between px-6 py-3">
        {/* Left Section */}
        <div className="flex items-center gap-4">{/* Cart */}</div>
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-800 cursor-pointer">
          تک لایف
        </div>
        {/* Search Bar (same style, cleaner) */}
        <div className="flex-1 mx-8">
          <div className="relative">
            <input
              type="text"
              placeholder="محصول، برند یا دسته مورد نظرتان را جستجو کنید"
              className="w-full bg-gray-100 rounded-xl py-3 pr-12 pl-4 text-sm outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
            <Search
              size={20}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>
        </div>
        {/* Auth */}

        <div className="flex gap-2.5 items-center">
            <div className="flex border rounded-lg overflow-hidden text-sm text-gray-700">
          <button className="px-4 py-2 hover:bg-gray-100 transition">
            ثبت نام
          </button>
          <span className="border-l"></span>
          <button className="px-4 py-2 hover:bg-gray-100 transition">
            ورود
          </button>
        </div>
        <button className="relative p-2 border rounded-lg hover:bg-gray-100 transition">
          <ShoppingCart size={20} className="text-gray-700" />
        </button>
        </div>
      </div>

      {/* ===== Bottom Navigation ===== */}
      <div className="flex items-center gap-8 px-6 py-3 text-sm text-gray-500 border-t">
        <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition">
          <Menu size={18} />
          دسته بندی محصولات
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition">
          <Clock size={18} />
          تونل زمان
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition">
          <Building2 size={18} />
          خرید سازمانی
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition">
          <Gift size={18} />
          کارت هدیه
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition">
          <CreditCard size={18} />
          خرید اقساطی
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition">
          <Gem size={18} />
          خرید طلای دیجیتال
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition font-medium">
          <Store size={18} />
          فروشنده شو
        </div>
      </div>
    </header>
  );
}
