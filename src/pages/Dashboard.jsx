import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../redux/authReducer";
import fetchApi from "../utils/api";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { product } = useSelector((state) => state.auth);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await fetchApi("/products?select=title");
        // console.log("Fetched products:", data.products);
        dispatch(addProduct(data.products));
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);
  return (
    <div>
      <h1>Dashboard</h1>
      {product.length > 0 ? (
        <ul>
          {product.map((prod, index) => (
            <li key={index}>{prod.title}</li>
          ))}
        </ul>
      ) : (
        <p>No products available</p>
      )}
    </div>
  );
};

export default Dashboard;
