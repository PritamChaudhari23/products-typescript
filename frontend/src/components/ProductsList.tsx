import { useEffect, useState } from "react";
import type { ProductList } from "../types";
import {
  getAllProducts,
  getProductCategories,
  searchProduct,
  filterProducts,
} from "../api";

import "./styles.scss";

const ProductsList = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [productList, setProductList] = useState<ProductList>({
    products: [],
    total: 0,
    skip: 0,
    limit: 0,
  });

  const [currentPage, setCurrentPage] = useState<number>(0);
  const [searchText, setSearchText] = useState<string>("");
  const [category, setCategory] = useState<string>("");

  const [categoryList, setCategoryList] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>("");
  const [order, setOrder] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        if (searchText) {
          const data = await searchProduct(searchText);
          setProductList(data);
        } else if (category) {
          const data = await filterProducts(category);
          setProductList(data);
        } else {
          const data = await getAllProducts(
            20,
            currentPage * 20,
            sortBy,
            order,
          );
          setProductList(data);
        }
      } catch (error) {
        setError("Failed to fetch products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [order, sortBy, category, searchText, currentPage]);

  useEffect(() => {
    const fetchCategories = async () => {
      const categories = await getProductCategories();
      setCategoryList(categories);
    };
    fetchCategories();
  }, []);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
    setCategory("");
    setCurrentPage(0);
  };

  const handleFilter = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(event.target.value);
    setSearchText("");
    setCurrentPage(0);
  };

  const handlePrevious = () => {
    setCurrentPage((currentPage) => currentPage - 1);
  };

  const handleNext = () => {
    setCurrentPage((currentPage) => currentPage + 1);
  };

  return (
    <div>
      <h2>Products List</h2>
      <p>See the list of all available products.</p>

      <div className="toolbar-container">
        <div className="toolbar">
          <label htmlFor="sortBy">
            Sort by:
            <select
              onChange={(e) => setSortBy(e.target.value)}
              defaultValue={""}
            >
              <option value="">None</option>
              <option value="title">Title</option>
              <option value="price">Price</option>
            </select>
          </label>

          <label htmlFor="order">
            Order:
            <select
              onChange={(e) => setOrder(e.target.value as "asc" | "desc")}
              defaultValue={"asc"}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </label>
        </div>

        <div className="toolbar">
          <label htmlFor="search">
            Search product:
            <input
              name="search"
              value={searchText}
              onChange={handleSearch}
              type="text"
              placeholder="Search product here.."
            />
          </label>

          <label htmlFor="filter">
            Category:
            <select onChange={handleFilter} defaultValue={""}>
              <option key="" value="">
                All Categories
              </option>
              {categoryList.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="toolbar">
          <button disabled={currentPage === 0} onClick={handlePrevious}>
            Previous
          </button>
          <button
            disabled={(currentPage + 1) * 20 >= productList.total}
            onClick={handleNext}
          >
            Next
          </button>
        </div>
      </div>

      {loading && <p>Loading products...</p>}

      {error && <p>Error: {error}</p>}

      {productList.products.length == 0 && !loading && (
        <p>No products found.</p>
      )}

      {productList.products.length > 0 && (
        <ol start={currentPage * 20 + 1}>
          {productList.products.map((product) => (
            <li key={product.id}>
              {product.title}: {product.description}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default ProductsList;
