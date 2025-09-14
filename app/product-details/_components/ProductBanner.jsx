import React, { useState } from 'react'
import Image from 'next/image'

function ProductBanner({ product }) {
  const [loading, setLoading] = useState(true)

  const banner = product?.banner?.url || product?.product2?.banner?.url
  const title = product?.title || product?.product2?.title || 'Product Image'

  return (
    <div className="flex-shrink-0 animate-fadeInUp hover:scale-105 transition-transform duration-500 relative w-[300px] h-[200px]">
      {loading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-lg"></div>
      )}

      {banner && (
        <Image
          src={banner}
          alt={title}
          width={300}
          height={200}
          className={`rounded-lg object-cover ${loading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}
          onLoadingComplete={() => setLoading(false)}
        />
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease forwards;
        }
      `}</style>
    </div>
  )
}

export default ProductBanner
