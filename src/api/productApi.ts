import axios from "axios";
import { BASE_URL, ENDPOINTS } from "./endpoints";

const api = axios.create({
  baseURL: BASE_URL,
});

export const getProducts = async (limit = 20, skip = 0) => {
  try {
    const response = await api.get(`${ENDPOINTS.products}?limit=${limit}&skip=${skip}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getProductById = async (id: number) => {
  try {
    const response = await api.get(ENDPOINTS.productDetail(id));
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const searchProducts = async (query: string) => {
  try {
    const response = await api.get(ENDPOINTS.search(query));
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getCategories = async () => {
  try {
    const response = await api.get(ENDPOINTS.categories);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getProductsByCategory = async (category: string) => {
  try {
    const response = await api.get(ENDPOINTS.categoryProducts(category));
    return response.data;
  } catch (error) {
    throw error;
  }
};