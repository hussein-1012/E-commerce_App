"use client";
import React, { useState, useEffect, useContext } from "react";
import { ShoppingCart, Star, Heart, Shield, Truck, RotateCw } from "lucide-react";
import { useAuth, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import CartApis from "../../_utils/CartApis";
import { CartContext } from "../../_context/CartContext"; 

function ProductInfo({ product }) {
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const { cart, setCart } = useContext(CartContext);

  useEffect(() => {
    if (product) {
      const timer = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(timer);
    }
  }, [product]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="animate-pulse bg-white rounded-2xl p-8 w-full max-w-4xl mx-auto">
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-6"></div>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/2 h-80 bg-gray-200 rounded-lg"></div>
            <div className="md:w-1/2 space-y-4">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
              <div className="h-10 bg-gray-200 rounded w-1/2 mt-8"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!isSignedIn) {
      router.push("/sign-in");
      return;
    }

    const newItem = { id: Date.now(), product: product };

    setCart((oldCart) => {
      const updatedCart = [...oldCart, newItem];
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return updatedCart;
    });

    if (user) {
      const data = {
        data: {
          username: user.fullName,
          email: user.primaryEmailAddress?.emailAddress,
          products: product?.collectionName === "products" ? [product.id] : [],
          product2s: product?.collectionName === "product2s" ? [product.id] : [],
        },
      };

      CartApis.addToCart(data)
        .then((res) => {
          console.log("Cart saved to database successfully", res.data);
        })
        .catch((err) => {
          console.log("Error saving cart to database:", err.response?.data || err.message);
        });
    }
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {product?.title}
        </h1>
        
        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex text-yellow-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={16} fill="currentColor" />
            ))}
          </div>
          <span className="text-sm text-gray-500">(42 reviews)</span>
        </div>
        
        {/* Price */}
        <div className="mb-6">
          <span className="text-3xl font-bold text-blue-600">${product?.price}</span>
          {product?.originalPrice && product.originalPrice > product.price && (
            <span className="ml-2 text-lg text-gray-500 line-through">${product.originalPrice}</span>
          )}
        </div>
        
        {/* Description */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
          <p className="text-gray-600 leading-relaxed">
            {product?.description?.[0]?.children?.[0]?.text || "No description available for this product."}
          </p>
        </div>
        
        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Shield size={16} className="text-green-500" />
            <span>1 Year Warranty</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Truck size={16} className="text-blue-500" />
            <span>Free Shipping</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <RotateCw size={16} className="text-purple-500" />
            <span>30-Day Returns</span>
          </div>
        </div>
        
        {/* Add to Cart Button */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleAddToCart}
            className="flex-1 py-3 bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors duration-300 shadow-md hover:shadow-lg font-medium"
          >
            <ShoppingCart size={20} />
            Add to Cart
          </button>
          
          <button 
            onClick={toggleFavorite}
            className={`px-6 py-3 border rounded-lg flex items-center justify-center gap-2 transition-colors duration-300 font-medium ${
              isFavorite 
                ? 'border-red-500 text-red-500 bg-red-50' 
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
            Favorite
          </button>
        </div>
        
        {/* Additional Info */}
        
      </div>
    </div>
  );
}

export default ProductInfo;