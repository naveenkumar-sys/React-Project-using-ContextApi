import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ProductsList from "./Pages/ProductsList";
import Cart from "./Pages/Cart";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <div>
          <Navbar />
        </div>
        <Routes>
          <Route path="/" element={<ProductsList />} />
          <Route path="/Cart" element={<Cart />} />
        </Routes>

        <div>
          <Footer />
        </div>
      </BrowserRouter>
    </div>
  );
};

export default App;
