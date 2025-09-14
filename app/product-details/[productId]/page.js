'use client'
import productApis from '../../_utils/productApis'
import React, { useEffect, useState} from 'react'
import BreadCrumb from '../../_components/BreadCrumb'
import ProductBanner from '../_components/ProductBanner'
import ProductInfo from '../_components/ProductInfo'
import { usePathname } from 'next/navigation'

function ProductDetails({params}) {
  const path = usePathname();
  const [productDetails, setProductDetails] = useState({});
  const [isProduct2, setIsProduct2] = useState(false);

  useEffect(()=>{
    getProductById_();
  },[params?.productId])

  const getProductById_ = async () => {
    try {
      const res = await productApis.getProductById(params?.productId);
      if (res?.data?.data) {
        setProductDetails(res.data.data);
        setIsProduct2(false);
      } else {
        throw new Error("Not found in product");
      }
    } catch (err) {
      const res2 = await productApis.getProduct2ById(params?.productId);
      setProductDetails(res2.data.data);
      setIsProduct2(true);
    }
  };

  return (
    <div className="px-10 py-8 md:px-28">
    <BreadCrumb path={path} />
    <div className="px-10 flex flex-col md:flex-row justify-around mt-10 gap-10">
      <ProductBanner product={productDetails} isProduct2={isProduct2} />
      <ProductInfo product={productDetails} isProduct2={isProduct2} />
    </div>
  </div>
  
  )
}

export default ProductDetails
