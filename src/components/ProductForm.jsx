import { useState } from "react";

function ProductForm({ onAdd }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Beverages"); // Default value
  const [quantity, setQuantity] = useState("");

  //handle submit
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop page refresh

    if (!name || !price || !quantity) {
      alert("Please fill all fields");
      return;
    }

    const newProduct = {
      name,
      category,
      price: Number(price),
      quantity: Number(quantity),
    };

    onAdd(newProduct);

    setName("");
    setPrice("");
    setQuantity("");
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h3>Add New Product</h3>
      <div className="form-group">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)} // React updates state on typing
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Beverages">Beverages</option>
          <option value="Food">Food</option>
          <option value="Electronics">Electronics</option>
          <option value="Personal Care">Personal Care</option>
        </select>

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Qty"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <button type="submit">Add Product</button>
      </div>
    </form>
  );
}

export default ProductForm;
