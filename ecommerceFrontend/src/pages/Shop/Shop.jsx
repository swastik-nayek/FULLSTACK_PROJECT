import React from 'react'
// import products from "../../data/products";
import ProductCard from '../../components/ProductCard/ProductCard';
import { useState, useEffect } from "react";

function Shop() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.log(error));
  }, []);

  const filteredProducts = products.filter((product) => {

    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      product.category === category;

    return matchSearch && matchCategory;

  });

  const categories = [
    "All",
    "Fruits",
    "Vegetables",
    "Dairy",
    "Bakery",
    "Beverages",
    "Snacks",
    "Rice & Grains",
    "Oils"
  ];
  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-6"
      />
      <div className="flex flex-wrap gap-3 mb-6">

        {
          categories.map((cat) => (

            <button
              key={cat}

              onClick={() => setCategory(cat)}

              className={`px-4 py-2 rounded

${category === cat
                  ? "bg-green-600 text-white"
                  : "bg-gray-200"
                }`}

            >

              {cat}

            </button>

          ))

        }

      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  )
}

export default Shop