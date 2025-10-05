import React, { useContext } from "react";
import Card from "./components/Card.jsx";
import AddtoCart from "./pages/AddtoCart.jsx";
import { CartProvider, UserContext } from "./components/CreateContext.js";
import {  Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

function AppContent() {
  const { cart, setCart } = useContext(UserContext);

  return (
    <div className="app-container">
      {/* 🧭 Navigation */}
   
      <Navbar cart={cart}></Navbar>


      {/* ⚙️ Routes */}
      <Routes>
        {/* 🏠 Home Page */}
        <Route
          path="/"
          element={
            <>
            
              
              <Card />
            </>
          }
        />

        {/* 🛒 Cart Page */}
        <Route
          path="/AddtoCart"
          element={<AddtoCart cart={cart} setCart={setCart} />}
        />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
    
        <AppContent />
     
    </CartProvider>
  );
}

export default App;

