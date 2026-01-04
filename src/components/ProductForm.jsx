import { useEffect, useState } from "react";

function ProductForm({
  products,
  setProducts,
  setCurrentPage,
  editProduct,
  setEditProduct,
  showToast
}) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });

  const [errors, setErrors] = useState({});

  //  edit data
  useEffect(() => {
    if (editProduct) {
      setFormData({
        name: editProduct.name || "",
        price: editProduct.price || "",
        category: editProduct.category || "",
        stock: editProduct.stock || "",
        description: editProduct.description || ""
      });
    }
  }, [editProduct]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Inline validation
    const newErrors = {};
    if (!formData.name) newErrors.name = "Product name is required";
    if (!formData.price) newErrors.price = "Price is required";
    if (!formData.category) newErrors.category = "Category is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

if (editProduct) {
  setProducts(
    products.map((p) =>
      p.id === editProduct.id ? { ...editProduct, ...formData } : p
    )
  );
  setEditProduct(null);
  showToast("Product updated successfully");
} else {
  setProducts([...products, { ...formData, id: Date.now() }]);
  showToast("Product added successfully");
}


    setFormData({
      name: "",
      price: "",
      category: "",
      stock: "",
      description: ""
    });

    setCurrentPage(1);
  };

  return (
    <div className="card add-product-card p-4 mb-4">
      <h4 className="form-title mb-3">
        {editProduct ? "Edit Product" : "Add Product"}
      </h4>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-2">
            <input
              className="form-control"
              name="name"
              placeholder="Product Name *"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <small className="text-danger">{errors.name}</small>}
          </div>

          <div className="col-md-6 mb-2">
            <input
              className="form-control"
              name="price"
              type="number"
              placeholder="Price *"
              value={formData.price}
              onChange={handleChange}
            />
            {errors.price && <small className="text-danger">{errors.price}</small>}
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-2">
            <input
              className="form-control"
              name="category"
              placeholder="Category *"
              value={formData.category}
              onChange={handleChange}
            />
            {errors.category && (
              <small className="text-danger">{errors.category}</small>
            )}
          </div>

          <div className="col-md-6 mb-2">
            <input
              className="form-control"
              name="stock"
              type="number"
              placeholder="Stock"
              value={formData.stock}
              onChange={handleChange}
            />
          </div>
        </div>

        <textarea
          className="form-control mb-3"
          name="description"
          placeholder="Description"
          rows="3"
          value={formData.description}
          onChange={handleChange}
        />

        <button className="btn btn-add w-100">
          {editProduct ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
}

export default ProductForm;
