import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-subtitle">مجموعة صيف 2025</span>
          <h1>اكتشف أسلوبك الفريد <br />مع تشكيلتنا الجديدة</h1>
          <p>أحدث صيحات الموضة والأزياء العصرية بأسعار تنافسية وجودة عالية.</p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">
              تصفح المنتجات
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
            <Link to="/register" className="btn btn-outline">
              انضم إلينا
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 18 1 18 1 3"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
              </div>
              <h3>شحن سريع ومجاني</h3>
              <p>للطلبات التي تزيد عن 500 ريال</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <h3>دفع آمن 100%</h3>
              <p>نضمن حماية بياناتك ومدفوعاتك</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3>جودة مضمونة</h3>
              <p>منتجات أصلية من أفضل الماركات</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </div>
              <h3>دعم فني 24/7</h3>
              <p>فريقنا جاهز لمساعدتك في أي وقت</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>تسوق حسب الفئة</h2>
            <Link to="/products" className="view-all">عرض الكل</Link>
          </div>
          <div className="categories-grid">
            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" alt="Women" />
              <div className="category-content">
                <h3>نساء</h3>
                <span>120 منتج</span>
              </div>
            </div>
            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1488161628813-99c974fc5b11?q=80&w=2070&auto=format&fit=crop" alt="Men" />
              <div className="category-content">
                <h3>رجال</h3>
                <span>85 منتج</span>
              </div>
            </div>
            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1522335789203-abd652322ed8?q=80&w=1987&auto=format&fit=crop" alt="Accessories" />
              <div className="category-content">
                <h3>إكسسوارات</h3>
                <span>45 منتج</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>اشترك في نشرتنا البريدية</h2>
            <p>احصل على خصم 10% على طلبك الأول وكن أول من يعلم عن العروض الجديدة</p>
            <form className="newsletter-form">
              <input type="email" placeholder="أدخل بريدك الإلكتروني" />
              <button type="submit">اشترك الآن</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
