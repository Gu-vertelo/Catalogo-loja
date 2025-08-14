import axios from 'axios';

const client = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

export const fetchProductsByCategory = async (category) => {
  const { data } = await client.get(`/products/category/${category}`);
  return data?.products ?? [];
};

export const fetchProductById = async (id) => {
  const { data } = await client.get(`/products/${id}`);
  return data;
};