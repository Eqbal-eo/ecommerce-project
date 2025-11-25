import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout as logoutAction } from '../redux/userSlice';
import { logout as logoutService } from '../services/authService';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const { totalQuantity } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleLogout = () => {
    logoutService();
    dispatch(logoutAction());
  };

  return (
    <div className="header">
      {/* Top Bar */}
      <div className="header-top">
        {/* Logo */}
        <Link to="/" className="header-logo">
          <span className="logo-text">آفاق</span>
        </Link>

        {/* Location */}
        <div className="header-option header-location">
          <div className="header-option-text">
            <span className="header-option-line1">موقع التوصيل</span>
            <span className="header-option-line2">الرياض 12345</span>
          </div>
        </div>

          <div className="header-search">
            <select className="search-select">
              <option>جميع الفئات</option>
              <option>إلكترونيات</option>
              <option>أزياء</option>
            </select>
            <input type="text" className="search-input" placeholder="بحث في آفاق" />
            <button className="search-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 64 64">
                <path d="M 27 9 C 17.075 9 9 17.075 9 27 C 9 36.925 17.075 45 27 45 C 31.129213 45 34.9263 43.587367 37.966797 41.240234 L 51.048828 54.322266 C 51.952828 55.226266 53.418266 55.226266 54.322266 54.322266 C 55.226266 53.418266 55.226266 51.952828 54.322266 51.048828 L 41.240234 37.966797 C 43.587367 34.9263 45 31.129213 45 27 C 45 17.075 36.925 9 27 9 z M 27 13 C 34.719 13 41 19.281 41 27 C 41 34.719 34.719 41 27 41 C 19.281 41 13 34.719 13 27 C 13 19.281 19.281 13 27 13 z"></path>
              </svg>
            </button>
          </div>

          {/* Nav Right */}
        <div className="header-nav">
          {/* Account */}
          <div className="header-option">
            <span className="header-option-line1">
              {isAuthenticated ? `مرحباً، ${user?.name}` : 'مرحباً، تسجيل الدخول'}
            </span>
            <div className="header-option-line2">
               {isAuthenticated ? (
                 <span onClick={handleLogout} style={{cursor: 'pointer'}}>خروج</span>
               ) : (
                 <Link to="/login" style={{color: 'white', textDecoration: 'none'}}>الحساب والقوائم</Link>
               )}
            </div>
          </div>

          {/* Orders */}
          <Link to="/orders" className="header-option">
            <span className="header-option-line1">الإرجاع</span>
            <span className="header-option-line2">والطلبات</span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="header-option header-cart">
            <div className="cart-icon-container">
              <span className="cart-icon">🛒</span>
              <span className="cart-count">{totalQuantity}</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="header-bottom">
        <div className="header-bottom-left">
          <span className="header-menu-icon">☰</span>
          <span className="header-menu-text">الكل</span>
        </div>
        <ul className="header-bottom-list">
          <li><Link to="/products">بيع</Link></li>
          <li><Link to="/products">عروض الجمعة</Link></li>
          <li><Link to="/products">الأكثر مبيعاً</Link></li>
          <li><Link to="/products">برايم</Link></li>
          <li><Link to="/products">وصل حديثاً</Link></li>
          <li><Link to="/products">كتب</Link></li>
          <li><Link to="/products">إلكترونيات</Link></li>
          <li><Link to="/products">أزياء</Link></li>
          {isAuthenticated && user?.role === 'ADMIN' && (
            <li><Link to="/admin">لوحة التحكم</Link></li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
