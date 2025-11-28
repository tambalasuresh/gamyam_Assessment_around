import { useEffect, useState } from "react";
import Products from "../products.json";
import { toast } from "react-toastify";

const MainComponent = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState(""); 
  const [page, setPage] = useState(1);
  const [tableShow, setTableShow] = useState(true);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    isActive: true,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);


  useEffect(() => {
    setItemsPerPage(tableShow ? 10 : 12);
  }, [tableShow]);

  useEffect(() => {
    setProducts(Products);
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(1); 
  };


  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(debouncedTerm.toLowerCase())
  );

  const indexOfLastItem = page * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const handleAddProduct = () => {
    setShowAddModal(true);
  }

  const handleSaveProduct = () => {
    if(!newProduct.name || !newProduct.price || !newProduct.category || !newProduct.stock) {
        alert("Please fill all required fields.");
        return;
    }

    if (editId) {  
        const updatedProducts = products.map((item) =>
        item.id === editId ? newProduct : item
        );

        setProducts(updatedProducts);
        toast.success("Product Updated Successfully!");
    } else {
        setProducts([...products, { ...newProduct, id: products.length + 1 }]);
        toast.success("Product Added Successfully!");
    }
    setEditId(null); 
        setNewProduct({
            name: "",
            price: "",
            category: "",
            stock: "",
            isActive: true,
        });
        setShowAddModal(false);
  }

  const handleEditProduct = (id) => {
  const productToEdit = products.find(p => p.id === id);

  if (!productToEdit) return;

  setNewProduct(productToEdit);   // Load product data into modal form
  setEditId(id);                  // Store which product is being edited
  setShowAddModal(true);          // Open modal
};

  return (
    <div className="container-fluid bg-dark" style={{ minHeight: "100vh", color: "white" }}>

      <div className="row border-bottom border-secondary align-items-center p-2">
        <div className="col d-flex justify-content-center">
          <h2 className="m-0">Product List</h2>
        </div>

        <div className="col-auto">
          <button
            className="btn btn-outline-light"
            onClick={() => setTableShow(!tableShow)}
          >
            {tableShow ? "Card" : "Table"}
          </button>
        </div>
      </div>

      <div className="row p-3">
        <div className="col-lg-6 col-md-8 col-sm-12 bg-dark">
          <div className="row g-2 align-items-center">
            <div className="col-sm-6 col-12">
              <input
                type="text"
                className="form-control"
                placeholder="Search Products..."
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>

            <div className="col-sm-3 col-6 text-secondary">
              {filteredProducts.length} products
            </div>

            <div className="col-sm-3 col-6 d-flex justify-content-end">
              <button className="btn btn-primary w-100"
              onClick={handleAddProduct}>Add Product</button>
            </div>
          </div>
        </div>
      </div>

      {tableShow ? (
        <div className="row">
            <div className="col-12">

                <div className="table-responsive">
                <table className="table table-dark table-striped table-bordered align-middle">

                    <thead className="text-center">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Stock</th>
                        <th>Is Active</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {currentProducts?.length === 0 ? (
                        <tr>
                        <td colSpan="7" className="text-center py-3">
                            No Products Available
                        </td>
                        </tr>
                    ) : (
                        currentProducts?.map((product) => (
                        <tr key={product.id}>
                            <td className="text-center">{product.id}</td>
                            <td>{product.name}</td>
                            <td>₹{product.price}</td>
                            <td>{product.category}</td>
                            <td className={product.stock > 0 ? "text-success" : "text-danger"}>
                            {product.stock}
                            </td>
                            <td>
                            <span
                                className={`badge px-3 py-2 ${
                                product.isActive ? "bg-success" : "bg-danger"
                                }`}
                            >
                                {product.isActive ? "Yes" : "No"}
                            </span>
                            </td>

                            <td>
                            <button className="btn btn-sm btn-warning"
                            onClick={() => handleEditProduct(product.id)}>Edit</button>
                            </td>
                        </tr>
                        ))
                    )}
                    </tbody>

                </table>
                </div>

            </div>
        </div>
      ) : (
        <div className="row">
          {currentProducts.length === 0 ? (
            <div className="col-12 text-center">No Products Available</div>
          ) : (
            currentProducts.map((product) => (
            <div className="col-lg-3 col-md-4 col-sm-6 col-12 mb-5" key={product.id}>
                <div className="custom-card">
                    <div className={`status-badge ${product.isActive ? "active" : "inactive"}`}>
                        {product.isActive ? "Active" : "Inactive"}
                    </div>

                    <div className="card-body">
                    <h5 className="card-title fw-bold">{product.name}</h5>

                    <p className="card-text m-0">
                        <strong>Price:</strong> ₹{product.price}
                    </p>

                    <p className="card-text m-0">
                        <strong>Category:</strong> {product.category}
                    </p>

                    <div className="mt-3">
                        <button className="btn btn-sm btn-warning w-50 me-2"
                        onClick={() => handleEditProduct(product.id)}>Edit</button>
                    </div>
                    </div>
                </div>
            </div>

            ))
          )}
        </div>
      )}

      <div className="d-flex justify-content-center my-3 pb-3">
        <button
          className="btn btn-light mx-2"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span className="text-white mt-2">
          Page {page} / {totalPages}
        </span>

        <button
          className="btn btn-light mx-2"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
      {showAddModal && (
            <div 
                className="modal fade show d-block"
                tabIndex="-1"
                style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
            >
                <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                    <h5 className="modal-title">Add New Product</h5>

                    <button
                        type="button"
                        className="btn-close"
                        onClick={() => setShowAddModal(false)}
                    ></button>
                    </div>

                    <div className="modal-body">

                        <div className="row mb-2 text-start">
                            <div className="col-6 text-start">
                            <label className="form-label text-start">Product Name <span className="text-danger">*</span></label>
                            <input type="text" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                            className="form-control" placeholder="Enter product name" />
                            </div>
                            <div className="col-6">
                            <label className="form-label">Product Cost <span className="text-danger">*</span></label>
                            <input type="number" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} className="form-control" placeholder="Enter product cost" />
                            </div>
                        </div>

                        <div className="row mb-2 text-start">
                            <div className="col-6 text-start">
                            <label className="form-label text-start">Category <span className="text-danger">*</span></label>
                                <select className="form-select" value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}>
                                    <option value="">Select Category</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Furniture">Furniture</option>
                                    <option value="Kitchen">Kitchen</option>
                                    <option value="Fashion">Fashion</option>
                                    <option value="Grocery">Grocery</option>
                                    <option value="Accessories">Accessories</option>
                                </select>
                            </div>
                            <div className="col-6">
                            <label className="form-label">Product Stock <span className="text-danger">*</span></label>
                            <input type="number" value={newProduct.stock} onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} className="form-control" placeholder="Enter product stock" />
                            </div>
                        </div>

                        <div className="row mb-2 text-start">
                            <div className="col-6 text-start">
                            <label className="form-label text-start">Is Active</label>
                                <select className="form-select" value={newProduct.isActive} onChange={(e) => setNewProduct({...newProduct, isActive: e.target.value === "true" })}>
                                    <option value="true">Yes</option>
                                    <option value="false">No</option>
                                </select>
                            </div>
                            {/* <div className="col-6">
                            <label className="form-label">Product Stock</label>
                            <input type="number" className="form-control" placeholder="Enter product stock" />
                            </div> */}
                        </div>


                        </div>
                    <div className="modal-footer">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setShowAddModal(false)}
                    >
                        Close
                    </button>
                    <button type="button" className="btn btn-primary"
                    disabled={!newProduct.name || !newProduct.price || !newProduct.category || !newProduct.stock}
                    onClick={handleSaveProduct}>
                        Save Product
                    </button>
                    </div>

                </div>
                </div>
            </div>
            )}


    </div>
  );
};

export default MainComponent;
