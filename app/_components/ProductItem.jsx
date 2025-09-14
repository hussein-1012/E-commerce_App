import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

function ProductItem({ product }) {
  const [loading, setLoading] = useState(true);
  const banner = product?.banner;

  useEffect(() => {
    if (product) {
      const timer = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(timer);
    }
  }, [product]);

  if (loading) {
    return (
      <div
        className="animate-pulse"
        style={{
          border: '1px solid #e0e0e0',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          width: '280px',
          margin: '15px',
          backgroundColor: '#fff',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ width: '100%', height: '180px', backgroundColor: '#e0e0e0' }}></div>
        <div style={{ padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ width: '60%', height: '16px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}></div>
          <div style={{ width: '40px', height: '16px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}></div>
        </div>
      </div>
    );
  }

  return (
    <Link href={`/product-details/${product?.documentId}`} className="no-underline">
      <div
        style={{
          border: '1px solid #e0e0e0',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          width: '280px',
          margin: '15px',
          backgroundColor: '#fff',
          cursor: 'pointer',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.boxShadow = '0 12px 25px rgba(0,0,0,0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        }}
      >
        {banner?.url && (
          <div style={{ width: '100%', height: '180px', position: 'relative' }}>
            <Image
              src={banner.url}
              alt={banner.alternativeText || product?.title || 'Product Image'}
              fill
              style={{
                objectFit: 'contain',
                backgroundColor: '#f5f5f5',
              }}
            />
          </div>
        )}

        <div
          style={{
            padding: '12px 14px',
            backgroundColor: '#fafafa',
            borderTop: '1px solid #e0e0e0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h2
            style={{
              fontSize: '1rem',
              color: '#333',
              fontWeight: '600',
              margin: 0,
              flex: 1,
            }}
          >
            {product?.title}
          </h2>

          <span
            style={{
              fontSize: '0.95rem',
              fontWeight: '700',
              color: '#fff',
              backgroundColor: '#0070f3',
              padding: '5px 10px',
              borderRadius: '8px',
              marginLeft: '8px',
              whiteSpace: 'nowrap',
            }}
          >
            ${product?.price}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default ProductItem;
