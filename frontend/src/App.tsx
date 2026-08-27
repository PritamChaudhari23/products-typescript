import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductsList from "./components/ProductsList";
import AddProduct from "./components/AddProduct";

function App() {
  return (
    <div className="App">
      <Router>
        <nav>
          <Link to="/">Products List</Link> | <Link to="/add">Add Product</Link>
        </nav>

        <Routes>
          <Route path="/" element={<ProductsList />} />
          <Route path="/add" element={<AddProduct />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
