
import { useState, useEffect, useCallback } from "react";
import { getProducts } from "../services/productService";

const useProducts = (limit = 20) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getProducts(limit);

      setProducts(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        err.message ||
        "Failed to fetch products."
      );
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    loading,
    error,
    refetch: fetchProducts,
  };
};

export default useProducts;
