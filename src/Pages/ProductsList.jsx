import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";

const ProductsList = () => {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="flex flex-wrap items-stretch justify-center gap-5 mt-5 pb-5">
      {products.map((ele) => {
        return <ProductCard key={ele.id} ele={ele} />;
      })}
    </div>
  );
};

export default ProductsList;
