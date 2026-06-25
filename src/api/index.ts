import axios from 'axios';
import type { ProductsResponse, Product } from '../types';
import { mapProductToTrip } from '../utils';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
});

export const getTrips = async (skip = 0, limit = 30): Promise<ProductsResponse> => {
  const { data } = await api.get(`/products?skip=${skip}&limit=${limit}`);
  return {
    ...data,
    products: data.products.map(mapProductToTrip),
  };
};

export const searchTrips = async (query: string): Promise<ProductsResponse> => {
  const { data } = await api.get(`/products/search?q=${query}`);
  return {
    ...data,
    products: data.products.map(mapProductToTrip),
  };
};

export const getCategories = async (): Promise<string[]> => {
  const { data } = await api.get('/products/categories');
  return data.map((c: any) => typeof c === 'string' ? c : c.slug || c.name);
};

export const getTripsByCategory = async (category: string): Promise<ProductsResponse> => {
  const { data } = await api.get(`/products/category/${category}`);
  return {
    ...data,
    products: data.products.map(mapProductToTrip),
  };
};

export const getTripById = async (id: string | number): Promise<Product> => {
  const { data } = await api.get(`/products/${id}`);
  return mapProductToTrip(data);
};
