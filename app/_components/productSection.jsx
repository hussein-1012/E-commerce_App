'use client';
import React, { useEffect, useState } from 'react';
import ProductList from './productList';
import productApis from '../_utils/productApis';

function ProductSection() {
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    getLatestProducts_();
  }, []);

  const getLatestProducts_ = () => {
    productApis.getLatestProducts()
      .then((res) => {
        console.log(res.data.data);
        setProductList(res.data.data);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      });
  };

  return (    
    <div id="products" className="px-10 md:px-20"> 
      <div className="relative text-center mt-10 mb-8">
        <h1 className="text-3xl font-bold text-center mt-10 mb-5 
              transition-transform duration-300 hover:scale-110 hover:text-blue-600">
          Latest Products
        </h1>

        <div className="absolute left-1/2 -bottom-2 h-[3px] w-32 bg-blue-600 
                        -translate-x-1/2 animate-expandLine"></div>
      </div>

      <ProductList productList={productList} />
    </div>
  );
}

export default ProductSection;
