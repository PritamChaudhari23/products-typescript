type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
};

type ProductList = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

type NewProduct = Omit<Product, "id">;

export type { Product, ProductList, NewProduct };