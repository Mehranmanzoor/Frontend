import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Create } from "../redux/Actions";
import userProfile from "../assets/user.png";
import { useDispatch } from "react-redux"; 

function CreateProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [ProductName, setProductName] = useState("");
  const [ProductDescription, setProductDescription] = useState("");
  const [Image, setImage] = useState(null); 
  const [ProductPrice, setProductPrice] = useState(0);
  const [ProductStock, setProductStock] = useState(0);
  const [Category, setCategory] = useState("");

  const categories = ["Electronics","Clothing","Shoes","Furniture","Books"];

  const handleSubmit = async () => {
    if (!Image) {
      alert("Please select a product image.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("ProductName", ProductName);
    formData.append("ProductDescription", ProductDescription);
    formData.append("Images", Image); 
    formData.append("ProductPrice", Number(ProductPrice));
    formData.append("ProductStock", Number(ProductStock));
    formData.append("Category", Category);

    const ok = await dispatch(Create(formData));
    setLoading(false);
    if (ok) navigate("/");
  };

  return (
    <div className="register animate__animated animate__backInDown">
      <h2 style={{ textAlign: "center" }}>
        Create Product <img src={userProfile} width={50} />
      </h2>

      <form encType="multipart/form-data">
        <div>
          <label>Product Name</label>
          <input
            type="text"
            value={ProductName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Product Description</label>
          <input
            type="text"
            value={ProductDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Product Image</label>
          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            accept="image/*"
            required
          />
        </div>

        <div>
          <label>Product Price</label>
          <input
            type="number"
            value={ProductPrice}
            onChange={(e) => setProductPrice(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Product Stock</label>
          <input
            type="number"
            value={ProductStock}
            onChange={(e) => setProductStock(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Category</label>
          <select
            value={Category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>
            {categories.map((c, index) => (
              <option key={index} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <button type="button" onClick={handleSubmit} disabled={loading}>
          {loading ? "Uploading..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}

export default CreateProduct;
