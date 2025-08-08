// import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import ProductListing from "./pages/ProductListing";
import Cart from "./pages/Cart";
import Nav from "./components/Nav";
import './App.css'
import "./styles.css";
import { CartProvider } from "./contexts/CartContext";
function App() {

  return (
    <>
    <CartProvider>
        <Router>
       <Nav/>
      <Routes>
        <Route path="/" element={<ProductListing/>} />
        <Route path="/cart" element={<Cart/>} />
      </Routes>
    </Router>
      </CartProvider>
        
    </>
  )
}

export default App
