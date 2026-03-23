import { Search, ShoppingCart, User, Menu, Heart } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ activeCategory, setCategory }) => {
  const categories = [
    "All Categories", 
    "Today's Deals", 
    "Men's Fashion", 
    "Women's Fashion", 
    "Cyberpunk Gear", 
    "New Arrivals", 
    "Customer Service"
  ];

  return (
    <header className="navbar">
      <div className="navbar-top">
        <div className="nav-brand" onClick={() => setCategory("All Categories")}>
          <Menu className="icon-menu" />
          <h2>JAMZY<span>CLOTH</span></h2>
        </div>
        
        <div className="nav-search">
          <input type="text" placeholder="Search for fashion, brands, and more..." />
          <button className="search-btn"><Search size={18} /></button>
        </div>
        
        <div className="nav-actions">
          <div className="nav-item">
            <User size={20} />
            <span>Sign In</span>
          </div>
          <div className="nav-item">
            <Heart size={20} />
            <span>Orders</span>
          </div>
          <div className="nav-item cart-item">
            <ShoppingCart size={20} />
            <span className="cart-count">3</span>
            <span>Cart</span>
          </div>
        </div>
      </div>
      
      <div className="navbar-bottom">
        <div className="nav-categories">
          {categories.map(cat => (
            <span 
              key={cat} 
              className={activeCategory === cat ? 'active' : ''} 
              onClick={() => setCategory(cat)}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
};
export default Navbar;
