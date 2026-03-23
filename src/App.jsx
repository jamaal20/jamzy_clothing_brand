import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import ProductGallery from './components/ProductGallery';
import Footer from './components/Footer';
import CustomerService from './components/CustomerService';

function App() {
  const [activeCategory, setActiveCategory] = useState("All Categories");

  return (
    <div className="app-container">
      <Navbar activeCategory={activeCategory} setCategory={setActiveCategory} />
      
      <div className="main-layout">
        {activeCategory !== "Customer Service" && <Sidebar />}
        <div className="content-area">
          {activeCategory === "All Categories" && <Hero />}
          
          {activeCategory === "Customer Service" ? (
            <CustomerService />
          ) : (
            <ProductGallery category={activeCategory} />
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
