import { useState, useEffect } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import FilterBar from "./components/FilterBar";

function App() {
  const [products, setProducts] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  useEffect(() => {
    fetch("http://localhost:3000/items")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  const handleDelete = async (id) => {
    setProducts(products.filter((item) => item._id !== id));

    try {
      await fetch(`http://localhost:3000/items/${id}`, {
        method: `DELETE`,
      });
      console.log("Deleted item:", id);
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  const handleEdit = async (id, currentName, currentPrice) => {
    const newName = prompt("Enter new name:", currentName);
    const newPrice = prompt("Enter new price", currentPrice);

    if (!newName || !newPrice) return;

    setProducts(
      products.map((item) => {
        if (item._id === id) {
          return { ...item, name: newName, price: Number(newPrice) };
        }
        return item;
      })
    );

    try {
      await fetch(`http://localhost:3000/items/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName, price: Number(newPrice) }),
      });
    } catch (error) {
      console.error("Error updating item:", error);
    }
  };

  const handleAddProduct = async (newProductData) => {
    try {
      const response = await fetch("http://localhost:3000/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProductData),
      });

      const savedItem = await response.json();
      setProducts([savedItem, ...products]);
    } catch (error) {
      console.error("Error adding item: ", error);
    }
  };

  const filteredProducts = products.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      filterCategory === "All" || item.category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">
      <h1>Simple Stock: React Edition ⚛️</h1>

      <ProductForm onAdd={handleAddProduct} />
      <FilterBar onSearch={setSearchTerm} onFilter={setFilterCategory} />

      <div className="card-grid">
        {filteredProducts.map((item) => (
          <ProductCard
            key={item._id}
            product={item}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
