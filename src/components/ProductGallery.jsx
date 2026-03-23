import React from 'react';
import { Star } from 'lucide-react';
import './ProductGallery.css';

const products = [
  { id: 1, brand: 'Nike', title: 'Neo-Street Glow Hoodie - Premium Techwear', price: '₦240,000', image: '/images/premium_hoodie.png', rating: 4.8, revs: 1204, badge: 'Best Seller', categories: ['Men', 'Cyberpunk', 'New'] },
  { id: 2, brand: 'Gucci', title: 'Embroidered Silk Bomber Jacket Limited Edition', price: '₦450,000', image: '/images/silk_jacket.png', rating: 4.9, revs: 856, badge: "Amazon's Choice", categories: ['Women', 'Men'] },
  { id: 3, brand: 'Adidas', title: 'Tactical Shadow Cargo Pants Black', price: '₦190,000', image: '/images/techwear_pants.png', rating: 4.5, revs: 342, badge: '', categories: ['Men', 'Cyberpunk'] },
  { id: 4, brand: 'Balenciaga', title: 'Nexus Arc Sneakers High Top', price: '₦320,000', image: '/images/futuristic_sneakers.png', rating: 4.7, revs: 2190, badge: 'Limited Deal', categories: ['Men', 'Cyberpunk', 'Deals'] },
  { id: 5, brand: 'Prada', title: 'Cyberpunk Platform Leather Boots', price: '₦550,000', image: '/images/cyberpunk_boots.png', rating: 5.0, revs: 142, badge: 'New Arrival', categories: ['Women', 'Cyberpunk', 'New'] },
  { id: 6, brand: 'Y-3', title: 'Crimson Glow Hoodie - Streetwear Essential', price: '₦260,000', image: '/images/premium_hoodie.png', filterClass: 'filter-invert', rating: 4.6, revs: 55, badge: '', categories: ['Women', 'Men', 'Deals'] },
  { id: 7, brand: 'Versace', title: 'Azure Silk Bomber High End', price: '₦480,000', image: '/images/silk_jacket.png', filterClass: 'filter-blue', rating: 4.8, revs: 198, badge: '', categories: ['Men', 'Deals'] },
  { id: 8, brand: 'Off-White', title: 'Neon Arc Sneakers Designer Variant', price: '₦380,000', image: '/images/futuristic_sneakers.png', filterClass: 'filter-sepia', rating: 4.4, revs: 410, badge: 'Sale', categories: ['Women', 'Cyberpunk', 'Deals'] },
  { id: 9, brand: 'Chanel', title: 'Elegant White Summer Dress', price: '₦150,000', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80', rating: 4.8, revs: 890, badge: "Amazon's Choice", categories: ['Women', 'Deals'] },
  { id: 10, brand: 'Dior', title: 'Midnight Noir Cocktail Dress', price: '₦820,000', image: 'https://images.unsplash.com/photo-1515347619362-75d318e826e7?auto=format&fit=crop&w=600&q=80', rating: 5.0, revs: 245, badge: 'New Arrival', categories: ['Women'] },
  { id: 11, brand: 'Zara', title: 'Avant-Garde Silhouette Coat', price: '₦400,000', image: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=600&q=80', rating: 4.6, revs: 67, badge: 'Low Stock', categories: ['Women', 'New'] },
  { id: 12, brand: 'Hermes', title: 'Designer Runway Floral Dress', price: '₦680,000', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=600&q=80', rating: 4.9, revs: 512, badge: 'Best Seller', categories: ['Women'] },
];

const ProductGallery = ({ category }) => {
  let filteredProducts = products;
  
  if (category === "Today's Deals") {
    filteredProducts = products.filter(p => p.categories.includes('Deals'));
  } else if (category === "Men's Fashion") {
    filteredProducts = products.filter(p => p.categories.includes('Men'));
  } else if (category === "Women's Fashion") {
    filteredProducts = products.filter(p => p.categories.includes('Women'));
  } else if (category === "Cyberpunk Gear") {
    filteredProducts = products.filter(p => p.categories.includes('Cyberpunk'));
  } else if (category === "New Arrivals") {
    filteredProducts = products.filter(p => p.categories.includes('New'));
  }

  return (
    <section className="gallery-section">
      <div className="container">
        <h2 className="section-title">{category === 'All Categories' ? 'Results' : category}</h2>
        <p className="results-info">Check each product page for other buying options.</p>
        
        {filteredProducts.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No products found in this category.</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                {product.badge && <div className="product-badge">{product.badge}</div>}
                <div className="product-image-container">
                  <img src={product.image} alt={product.title} className={`product-image ${product.filterClass || ''}`} />
                </div>
                <div className="product-info-dense">
                  <p className="product-brand">{product.brand}</p>
                  <h3 className="product-title">{product.title}</h3>
                  <div className="product-rating">
                    <div className="stars-flex">
                      <Star size={16} fill="#FF9900" color="#FF9900" />
                      <Star size={16} fill="#FF9900" color="#FF9900" />
                      <Star size={16} fill="#FF9900" color="#FF9900" />
                      <Star size={16} fill="#FF9900" color="#FF9900" />
                      <Star size={16} fill="transparent" color="#FF9900" />
                    </div>
                    <span className="rev-count">{product.revs}</span>
                  </div>
                  <div className="price-row">
                    <span className="product-price">{product.price}</span>
                    <span className="prime-logo"><i>prime</i></span>
                  </div>
                  <p className="delivery-info">FREE delivery <strong>Tomorrow, Mar 24</strong></p>
                  <button className="add-cart-btn">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGallery;
