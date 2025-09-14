import axiosClient from "./axiosClient";

const addToCart = (payload) => {
  try {
    // إضافة expiry date بعد 30 ثانية (للاختبار)
    const expiryDate = new Date();
    expiryDate.setSeconds(expiryDate.getSeconds() + 30);
    
    // البيانات بتكون جوة data.data في Strapi
    const dataWithExpiry = {
      data: {
        ...payload.data, // احتفظ بالبيانات الأصلية
        expiryDate: expiryDate.toISOString()
      }
    };
    
    console.log("Sending to Strapi:", dataWithExpiry); // Debug
    return axiosClient.post("/carts", dataWithExpiry);
  } catch (error) {
    console.error("Error in addToCart:", error);
    throw error;
  }
};

const getUserCartItems = (email) => {
  if (!email) return Promise.resolve({ data: { data: [] } });
  
  const now = new Date().toISOString();
  
  return axiosClient.get("/carts", {
    params: {
      "filters[email][$eq]": email,
      "filters[expiryDate][$gt]": now,
      "populate[products][populate]": "banner",
      "populate[product2s][populate]": "banner",
    },
  });
};

const deleteCartItem = (id) => axiosClient.delete(`/carts/${id}`);

export default { 
  addToCart,
  getUserCartItems,
  deleteCartItem,
};