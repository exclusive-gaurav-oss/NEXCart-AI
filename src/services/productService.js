
import api from "./api";

// Fetch all products from the backend.
export const getProducts = async (limit = 20) => {
  const response = await api.get("/products/", {
    params: { limit },
  });

  return response.data;
};

// Fetch a single product using its ID.
export const getProductById = async (productId) => {
  const response = await api.get(`/products/${productId}`);

  return response.data;
};

// Create a new product.
export const createProduct = async (productData) => {
  const response = await api.post("/products/", productData);

  return response.data;
};
