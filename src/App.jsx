import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  //local storage 
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewType, setViewType] = useState("list");
  const [editProduct, setEditProduct] = useState(null);
  const [toast, setToast] = useState({ show: false, message: "" });

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 3000);
  };

  const itemsPerPage = 5;

  //when product changes
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Delete product
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    setProducts(products.filter((p) => p.id !== id));
    showToast("Product deleted successfully");
  };

  // Filter products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-4 mb-5">
      <h2 className="app-title mb-4">Product Management Dashboard</h2>
      {toast.show && (
        <div
          className="toast show position-fixed bottom-0 end-0 m-4"
          style={{ zIndex: 9999 }}
        >
          <div className="toast-body bg-success text-white rounded">
            {toast.message}
          </div>
        </div>
      )}

      <SearchBar
        onSearch={(value) => {
          setSearchTerm(value);
          setCurrentPage(1);
        }}
      />

      <ProductForm
        products={products}
        setProducts={setProducts}
        setCurrentPage={setCurrentPage}
        editProduct={editProduct}
        setEditProduct={setEditProduct}
        showToast={showToast}
      />

      <div className="d-flex gap-2 mb-3">
        <button
          className={`btn btn-toggle ${viewType === "list" ? "active" : ""}`}
          onClick={() => setViewType("list")}
        >
          List View
        </button>

        <button
          className={`btn btn-toggle ${viewType === "card" ? "active" : ""}`}
          onClick={() => setViewType("card")}
        >
          Card View
        </button>
      </div>

      <ProductList
        products={filteredProducts}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
        viewType={viewType}
        onEdit={setEditProduct}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
