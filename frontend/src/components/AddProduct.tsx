import React, { useEffect, useState } from "react";
import type { NewProduct } from "../types";
import { addProduct, getProductCategories } from "../api";

const AddProduct = () => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [categoryList, setCategoryList] = useState<string[]>([]);
  const [newProduct, setNewProduct] = useState<NewProduct>({
    title: "",
    description: "",
    price: 0,
    category: "",
  });

  useEffect(() => {
    const fetchCategories = async () => {
      const categories = await getProductCategories();
      setCategoryList(categories);
    };
    fetchCategories();
  }, []);

  const handleAddProduct = async (
    event: React.SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    try {
      setIsSubmitting(true);
      const response = await addProduct(newProduct);
      if (response.id) {
        setSuccess("Product added successfully");
        setNewProduct({ title: "", description: "", price: 0, category: "" });
      }
    } catch (error) {
      setError("Error in adding product");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setNewProduct({
      ...newProduct,
      [name]: name === "price" ? parseFloat(value) : value,
    });
  };

  return (
    <div>
      <h2>Add Product</h2>
      <p>Add a new product to the inventory.</p>

      <div className="form-container">
        {isSubmitting ? (
          <h3>Adding Product....</h3>
        ) : (
          <form className="form" onSubmit={handleAddProduct}>
            <div className="form-field">
              <label>
                Title
                <input
                  name="title"
                  value={newProduct.title}
                  onChange={handleInputChange}
                  required
                  type="text"
                  placeholder="Enter title.."
                />
              </label>
            </div>

            <div className="form-field">
              <label>
                Description
                <input
                  name="description"
                  value={newProduct.description}
                  required
                  onChange={handleInputChange}
                  type="text"
                  placeholder="Enter description.."
                />
              </label>
            </div>

            <div className="form-field">
              <label>
                Price
                <input
                  name="price"
                  value={newProduct.price}
                  onChange={handleInputChange}
                  required
                  type="number"
                  placeholder="Enter price.."
                />
              </label>
            </div>

            <div className="form-field">
              <label htmlFor="filter">
                Category:
                <select
                  onChange={(event) => {
                    setNewProduct({
                      ...newProduct,
                      category: event.target.value,
                    });
                  }}
                  defaultValue={""}
                >
                  {categoryList.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button className="submit-button" type="submit">
              Add Product
            </button>
          </form>
        )}

        {error && <p style={{ color: "red" }}>{error}</p>}

        {success && <p style={{ color: "green" }}>{success}</p>}
      </div>
    </div>
  );
};

export default AddProduct;
