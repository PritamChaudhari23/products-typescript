import axios from "axios";
import type { Product, ProductList, NewProduct } from "./types";

const BASE_URL = "http://localhost:5000/products";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const getAllProducts = async (
  limit?: number,
  skip?: number,
  sortBy?: string,
  order?: "asc" | "desc",
): Promise<ProductList> => {
  try {
    const response = await axiosInstance.get("/", {
      params: {
        limit,
        skip,
        sortBy,
        order,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching all products:", error);
    throw error;
  }
};

const getSingleProduct = async (id: number): Promise<Product> => {
  try {
    const response = await axiosInstance.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
};

const searchProduct = async (searchText: string): Promise<ProductList> => {
  try {
    const response = await axiosInstance.get(`/search?q=${searchText}`);
    return response.data;
  } catch (error) {
    console.error("Error searching product:", error);
    throw error;
  }
};

const filterProducts = async (filterCategory: string): Promise<ProductList> => {
  try {
    const response = await axiosInstance.get(`/category/${filterCategory}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching filtered products:", error);
    throw error;
  }
};

const getProductCategories = async (): Promise<string[]> => {
  try {
    const response = await axiosInstance.get("/category-list");
    return response.data;
  } catch (error) {
    console.error("Error getting product categories:", error);
    throw error;
  }
};

const addProduct = async (product: NewProduct): Promise<Product> => {
  try {
    const response = await axiosInstance.post("/add", product);
    return response.data;
  } catch (error) {
    console.error("Error adding new product:", error);
    throw error;
  }
};

export {
  getAllProducts,
  getSingleProduct,
  searchProduct,
  filterProducts,
  getProductCategories,
  addProduct,
};
