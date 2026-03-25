import Image from 'next/image'
import React from 'react'
import hero  from '@/public/akhil-yerabati-Q2uV5TkjNz8-unsplash.jpg'

export function Hero() {
  return (
    <div className="relative w-full bg-white">
      <div className="mx-auto max-w-7xl lg:px-8">
        <div className="rounded-lg bg-gray-200 p-4">
          <Image
            className="aspect-[3/2] w-full rounded-lg bg-gray-50 object-cover lg:aspect-auto lg:h-[400px]"
            src={hero}            alt=""
          />
        </div>
      </div>
    </div>
  )
}
