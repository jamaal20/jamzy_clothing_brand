import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="filter-group">
        <h3>Departments</h3>
        <ul>
          <li><input type="checkbox"/> Men's Clothing</li>
          <li><input type="checkbox"/> Women's Clothing</li>
          <li><input type="checkbox"/> Cyberpunk Gear</li>
          <li><input type="checkbox"/> Footwear</li>
          <li><input type="checkbox"/> Accessories</li>
        </ul>
      </div>
      
      <div className="filter-group">
        <h3>Brands</h3>
        <ul>
          <li><input type="checkbox"/> Nike</li>
          <li><input type="checkbox"/> Gucci</li>
          <li><input type="checkbox"/> Adidas</li>
          <li><input type="checkbox"/> Prada</li>
          <li><input type="checkbox"/> Balenciaga</li>
        </ul>
      </div>
      
      <div className="filter-group">
        <h3>Price (₦)</h3>
        <ul>
          <li><input type="radio" name="price" /> Under ₦100,000</li>
          <li><input type="radio" name="price" /> ₦100k - ₦250k</li>
          <li><input type="radio" name="price" /> ₦250k - ₦500k</li>
          <li><input type="radio" name="price" /> Over ₦500k</li>
        </ul>
      </div>
      
      <div className="filter-group">
        <h3>Customer Reviews</h3>
        <div className="stars">⭐⭐⭐⭐⭐ & Up</div>
        <div className="stars">⭐⭐⭐⭐ & Up</div>
        <div className="stars">⭐⭐⭐ & Up</div>
      </div>
    </aside>
  );
};
export default Sidebar;
