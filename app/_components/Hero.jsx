'use client'

import React from 'react'
import Link from 'next/link'

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-card text-center">
          <h1 className="text-4xl sm:text-5xl font-bold">
            Shop the Latest Trends &  
            <strong className="highlight"> Save More </strong>
            Every Day
          </h1>

          <p className="mt-4 sm:text-lg muted">
            Discover thousands of products at unbeatable prices. Enjoy fast delivery, secure checkout, and exclusive deals made just for you.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <Link href="/products" className="btn-primary">
              <button  className="btn-primary">
              Start Shopping
              </button>
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          background: radial-gradient(800px 400px at 10% 10%, rgba(255,165,0,0.1), transparent 8%),
                      radial-gradient(600px 300px at 90% 80%, rgba(255,140,0,0.08), transparent 10%),
                      linear-gradient(180deg,#fff7f0,#ffe9d6);
          color: #2d2d2d;
          padding: 60px 20px;
          min-height: 100vh;
          display: flex;
          align-items: center;
        }
        .container {
          max-width: 1180px;
          margin: 0 auto;
          width: 100%;
        }
        .hero-card {
          background: rgba(255,255,255,0.75);
          border: 1px solid rgba(255,165,0,0.15);
          border-radius: 20px;
          padding: 40px 24px;
          backdrop-filter: blur(10px);
          box-shadow: 0 12px 28px rgba(0,0,0,0.1);
        }
        .highlight {
          color: #ff7a00;
        }
        .muted {
          color: rgba(0,0,0,0.65);
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 32px;
          border-radius: 12px;
          font-weight: 600;
          background: linear-gradient(90deg,#ff9966,#ff5e62);
          color: #ffffff;
          font-size: 1.1rem;
          box-shadow: 0 8px 24px rgba(255, 120, 80, 0.3);
          transition: all 0.25s ease;
          text-decoration: none;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(255, 120, 80, 0.45);
          background: linear-gradient(90deg,#ff512f,#dd2476);
        }
      `}</style>
    </section>
  )
}

export default Hero
