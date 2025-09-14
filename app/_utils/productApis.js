import axiosClient from './axiosClient';

// Get all products
const getLatestProducts = () =>
  axiosClient.get('/products?populate=*');

const getLatestProduct2s = () =>
  axiosClient.get('/product2s?populate=*');

// Get single product by documentId
const getProductById = (documentId) =>
  axiosClient.get(`/products/${documentId}?populate=*`);

const getProduct2ById = (documentId) =>
  axiosClient.get(`/product2s/${documentId}?populate=*`);

export default {
  getLatestProducts,
  getProductById,
  getLatestProduct2s,
  getProduct2ById,

};
