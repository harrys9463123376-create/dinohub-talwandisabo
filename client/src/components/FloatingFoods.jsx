import React from 'react';

const FLOATING_ITEMS = [
  {
    id: 'croissant-top',
    src: '/images/float-croissant.png',
    label: 'Golden Croissant',
    price: 'Fresh Baked',
    className: 'top-20 right-[4%] w-24 sm:w-32 lg:w-40',
    style: { '--dur': '8.2s', '--delay': '0s', '--rot': '-12deg' },
    anim: 'animate-float-drift',
    isPng: true,
  },
  {
    id: 'beans-left',
    src: '/images/float-coffee-beans.png',
    label: 'Roasted Espresso Beans',
    price: 'Single Origin',
    className: 'top-[32%] left-[2%] w-16 sm:w-24 lg:w-28',
    style: { '--dur': '6.8s', '--delay': '0.9s', '--rot': '16deg' },
    anim: 'animate-float-slow',
    isPng: true,
  },
  {
    id: 'cup-right',
    src: '/images/float-cup-card.jpg',
    label: 'Hot Coffee',
    price: '₹50',
    className: 'bottom-[16%] right-[5%] w-20 sm:w-28 rounded-full border-2 border-[#d4a44d]/60 shadow-[0_18px_40px_rgba(0,0,0,0.5)] object-cover aspect-square',
    style: { '--dur': '7.4s', '--delay': '0.4s', '--rot': '8deg' },
    anim: 'animate-float-slow',
    isPng: false,
  },
  {
    id: 'pizza-left',
    src: '/images/cat-pizza.jpg',
    label: 'Paneer Pizza',
    price: 'From ₹109',
    className: 'bottom-[14%] left-[4%] w-20 sm:w-28 rounded-full border-2 border-[#d4a44d]/60 shadow-[0_18px_40px_rgba(0,0,0,0.5)] object-cover aspect-square',
    style: { '--dur': '9s', '--delay': '1.2s', '--rot': '-9deg' },
    anim: 'animate-float-drift',
    isPng: false,
  },
  {
    id: 'beans-bottom',
    src: '/images/float-coffee-beans.png',
    label: 'Arabica Roast',
    price: '100% Fresh',
    className: 'top-[14%] left-[12%] w-12 sm:w-16 opacity-85 hidden md:block',
    style: { '--dur': '7.8s', '--delay': '1.8s', '--rot': '-24deg' },
    anim: 'animate-float-slow',
    isPng: true,
  },
  {
    id: 'shake-medallion',
    src: '/images/cat-shake.jpg',
    label: 'Oreo Shake',
    price: '₹99',
    className: 'top-[48%] right-[2%] w-16 sm:w-24 rounded-full border-2 border-[#ecc97b]/50 shadow-[0_18px_38px_rgba(0,0,0,0.45)] object-cover aspect-square hidden lg:block',
    style: { '--dur': '8.6s', '--delay': '0.6s', '--rot': '10deg' },
    anim: 'animate-float-drift',
    isPng: false,
  },
  {
    id: 'donut-badge',
    src: '/images/cat-dessert.jpg',
    label: 'Warm Choco Lava',
    price: '₹60',
    className: 'bottom-[38%] left-[1.5%] w-16 sm:w-20 rounded-full border-2 border-[#ecc97b]/50 shadow-[0_14px_30px_rgba(0,0,0,0.45)] object-cover aspect-square hidden xl:block',
    style: { '--dur': '7.1s', '--delay': '1.5s', '--rot': '-6deg' },
    anim: 'animate-float-slow',
    isPng: false,
  },
];

export default function FloatingFoods({ onSelect }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
      {FLOATING_ITEMS.map((item) =>
        item.isPng ? (
          <div
            key={item.id}
            style={item.style}
            className={`group pointer-events-auto absolute ${item.anim} ${item.className}`}
          >
            <div
              onClick={() => onSelect && onSelect(item)}
              className="relative cursor-pointer floating-food-item drop-shadow-[0_18px_28px_rgba(0,0,0,0.42)]"
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                className="w-full h-auto select-none pointer-events-none"
              />
              <div className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#d4a44d]/40 bg-[#1a100b]/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#ecc97b] opacity-0 transition-opacity duration-200 group-hover:opacity-100 shadow-lg">
                {item.label} · {item.price}
              </div>
            </div>
          </div>
        ) : (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect && onSelect(item)}
            style={item.style}
            title={`${item.label} (${item.price})`}
            className={`group pointer-events-auto absolute ${item.anim} ${item.className} cursor-pointer floating-food-item`}
          >
            <img
              src={item.src}
              alt={item.label}
              loading="lazy"
              className="h-full w-full rounded-full object-cover select-none"
            />
            <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#d4a44d]/50 bg-[#1a100b]/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#ecc97b] opacity-0 transition-opacity duration-200 group-hover:opacity-100 shadow-xl">
              {item.label} · {item.price}
            </span>
          </button>
        )
      )}
    </div>
  );
}
