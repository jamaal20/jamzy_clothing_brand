import React from 'react';
import { Mail, Phone, MessageSquare } from 'lucide-react';
import './CustomerService.css';

const CustomerService = () => {
  return (
    <section className="cs-section">
      <h1 className="cs-title">Hello. What can we help you with?</h1>
      
      <div className="cs-grid">
        <div className="cs-card">
          <div className="img-holder">📦</div>
          <h3>Your Orders</h3>
          <p>Track packages, edit or cancel orders.</p>
        </div>
        <div className="cs-card">
          <div className="img-holder">🔄</div>
          <h3>Returns & Refunds</h3>
          <p>Return or exchange items.</p>
        </div>
        <div className="cs-card">
          <div className="img-holder">⚙️</div>
          <h3>Account Settings</h3>
          <p>Change email or password, update login information.</p>
        </div>
        <div className="cs-card">
          <div className="img-holder">💳</div>
          <h3>Payment Options</h3>
          <p>Add or edit payment methods, check balances.</p>
        </div>
      </div>
      
      <div className="cs-contact">
        <h2>Contact Us</h2>
        <div className="contact-methods">
          <button><Phone size={20}/> Call Us</button>
          <button><MessageSquare size={20}/> Chat Support</button>
          <button><Mail size={20}/> Email Us</button>
        </div>
      </div>
    </section>
  );
};

export default CustomerService;
