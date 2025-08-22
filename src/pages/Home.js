import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

const productsData = [
  { id: 1, name: "Product A", price: 20 },
  { id: 2, name: "Product B", price: 35 },
  { id: 3, name: "Product C", price: 50 },
  { id: 4, name: "Product D", price: 15 },
  { id: 5, name: "Product E", price: 80 },
  { id: 6, name: "Product F", price: 25 },
  { id: 7, name: "Product G", price: 45 },
];

const Home = () => {
  const [products, setProducts] = useState([]);

  // عرض المنتجات مباشرة بعد نصف ثانية (يمكن تقليلها)
  useEffect(() => {
    const timer = setTimeout(() => setProducts(productsData), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Our Products</h2>
      <div className="row">
        {products.map(product => (
          <div key={product.id} className="col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center mb-3">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
