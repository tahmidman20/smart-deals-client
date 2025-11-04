import React, { useEffect, useState } from "react";
import Product from "../product/Product";

const LatestProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch("http://localhost:3000/latest-products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching latest products:", error);
      }
    };
    loadProducts();
  }, []);

  return (
    <div className="">
      <h1 className="text-5xl text-center">
        Recent <span className="text-primary">Product</span>
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <Product key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default LatestProducts;
