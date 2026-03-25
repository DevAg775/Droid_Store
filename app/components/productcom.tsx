import React from 'react'
import img1 from '@/public/Apple-iPhone-16-Pro-hero-geo-240909_inline.jpg.large.jpg'
import mac from '@/public/Macbook-A1708.png'
import earpod from '@/public/61sRKTAfrhL.webp'
import iphone from '@/public/Apple-iPhone-17-Pro-Max-Cosmic-Orange.webp'
import Image from 'next/image';


export function ProductComp() {
  const data = [
    {
      title: "iPhone 15 Pro",
      description: "Apple's flagship smartphone with A17 Pro chip",
      tag: ["smartphone", "apple", "ios"],
      size: ["128GB", "256GB", "512GB", "1TB"],
      image: img1
    },
    {
      title: "AirPods Pro (2nd Gen)",
      description: "Wireless earbuds with Active Noise Cancellation and Spatial Audio.",
      tag: ["earbuds", "audio", "wireless"],
      size: ["One Size"],
      image: earpod
    },

    {
      title: "MacBook Air M2",
      description: "Lightweight laptop powered by Apple M2 chip with all-day battery life.",
      tag: ["laptop", "macbook", "apple"],
      size: ["13-inch", "15-inch"],
      image: mac
    },
    // {
    //   title: "MacBook Pro M3",
    //   description: "High-performance laptop for professionals with M3 chip and Liquid Retina display.",
    //   tag: ["laptop", "pro", "apple"],
    //   size: ["14-inch", "16-inch"],
    //   image: "https://example.com/macbookpro.jpg"
    // },
    {
      title: "iPad Pro",
      description: "Powerful tablet with M-series chip, ideal for creatives and professionals.",
      tag: ["tablet", "ipad", "apple"],
      size: ["11-inch", "13-inch"],
      image: iphone
    },
    // {
    //   title: "Apple Watch Series 9",
    //   description: "Smartwatch with fitness tracking, health monitoring, and seamless iPhone integration.",
    //   tag: ["watch", "wearable", "apple"],
    //   size: ["41mm", "45mm"],
    //   image: "https://example.com/applewatch.jpg"
    // },
    // {
    //   title: "AirPods Max",
    //   description: "Over-ear headphones with high-fidelity audio and premium build quality.",
    //   tag: ["headphones", "audio", "premium"],
    //   size: ["One Size"],
    //   image: "https://example.com/airpodsmax.jpg"
    // }
  ];

  return (
    <div className="mx-auto grid w-full max-w-7xl items-center space-y-4 px-2 py-10 md:grid-cols-2 md:gap-6 md:space-y-0 lg:grid-cols-4">
      {data.map((item, index) => (

    <div key={index} className="rounded-md border h-[500px] flex flex-col">
  <Image
    src={item.image}
    alt={item.title}
    className="aspect-[16/9] object-contain
 w-full rounded-md md:aspect-auto md:h-[300px] lg:h-[200px] shrink-0"
  />
  <div className="p-4 flex flex-col flex-1 overflow-hidden">
    <h1 className="inline-flex items-center text-lg font-semibold">{item.title}</h1>
    <p className="mt-3 text-sm text-gray-600 line-clamp-3">
      {item.description}
    </p>
    <div className="mt-4">
      {item.tag.map((tag, i) => (
        <span
          key={i}
          className="mb-2 mr-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-[10px] font-semibold text-gray-900"
        >
          #{tag}
        </span>
      ))}
    </div>
    <div className="mt-3 flex items-center space-x-2">
      <span className="block text-sm font-semibold">Size: </span>
      {item.size.map((tag, i) => (
        <span key={i} className="block cursor-pointer rounded-md border border-gray-300 p-1 px-2 text-xs font-medium">
          {tag}
        </span>
      ))}
    </div>
    <button
      type="button"
      className="mt-auto w-full rounded-sm bg-black px-2 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
    >
      Add to Cart
    </button>
  </div>
</div>
      ))}
    </div>
  )
}
