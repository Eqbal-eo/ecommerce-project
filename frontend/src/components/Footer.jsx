import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>عن المتجر</h3>
          <p>متجرك الإلكتروني الموثوق للتسوق عبر الإنترنت</p>
        </div>
        
        <div className="footer-section">
          <h3>روابط سريعة</h3>
          <ul>
            <li><a href="/">الرئيسية</a></li>
            <li><a href="/products">المنتجات</a></li>
            <li><a href="/cart">السلة</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>تواصل معنا</h3>
          <p>info@mystore.com</p>
          <p>+123 456 789</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 متجري. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
};

export default Footer;
