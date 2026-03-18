export const BASE_URL = "https://dummyjson.com";

export const ENDPOINTS = {
  products: "/products",
  productDetail: (id: number) => `/products/${id}`,
  search: (query: string) => `/products/search?q=${query}`,
  categories: "/products/category-list",
  categoryProducts: (category: string) => `/products/category/${category}`,
};