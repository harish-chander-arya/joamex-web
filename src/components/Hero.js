'use client';
import './Hero.css';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { categories } from '../data/categories';
import {
  ACIcon,
  ElectricianIcon,
  PaintingIcon,
  HomeIcon,
  ToolsIcon,
  ApplianceIcon,
  BeautyIcon,
  GroomingIcon,
  SecurityIcon
} from './ServiceIcons';

export default function Hero() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkLocalUser = () => {
      const stored = localStorage.getItem('user');
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch (e) {
          console.error(e);
        }
      } else {
        setUser(null);
      }
    };

    checkLocalUser();

    window.addEventListener('user-login', checkLocalUser);
    window.addEventListener('user-updated', checkLocalUser);
    return () => {
      window.removeEventListener('user-login', checkLocalUser);
      window.removeEventListener('user-updated', checkLocalUser);
    };
  }, []);

  const handleCategoryClick = (categoryKey) => {
    setSelectedCategory(selectedCategory === categoryKey ? null : categoryKey);
  };

  const serviceCategories = [
    { key: 'ac', icon: ACIcon, label: 'AC & Appliance Repair' },
    { key: 'electrician', icon: ElectricianIcon, label: 'Electrician & Plumber' },
    { key: 'cleaning', icon: PaintingIcon, label: 'Cleaning & Pest Control' },
    { key: 'renovation', icon: HomeIcon, label: 'Renovation & Interior' },
    { key: 'fabrication', icon: ToolsIcon, label: 'Fabrication & Roofing' },
    { key: 'beauty', icon: BeautyIcon, label: 'Women\'s Beauty & Spa' },
    { key: 'grooming', icon: GroomingIcon, label: 'Men\'s Grooming' },
    { key: 'homecare', icon: ApplianceIcon, label: 'Home Care & Support' },
    { key: 'security', icon: SecurityIcon, label: 'Home Security & Solar' },
  ];

  return (
    <section className="hero">
      <div className="hero-container">
        <h1 className="hero-title">
          {user ? `Welcome back, ${user.fullName.split(' ')[0]}!` : "Home service experts at your doorstep"}
        </h1>
        {user && <p className="hero-welcome-sub" style={{ textAlign: 'center', color: '#64748b', marginTop: '-10px', fontSize: '18px', fontWeight: '500' }}>What can we help you with today?</p>}

        <div className="hero-wrapper">
          {/* LEFT SIDE - Promotional Banner */}
          <div className="hero-left">
            <div className="promo-banner">
              <div className="promo-image">
                <img src="/slider1.jpg" alt="Home Cleaning" />
                <div className="promo-badge">Flash Sale</div>
                <div className="promo-text">
                  <h2>HOME CLEANING</h2>
                  <p className="promo-subtitle">Natural</p>
                  <p className="promo-offer">Up to 40% OFF on Deep Cleaning</p>
                </div>
              </div>
            </div>

            <div className="bottom-grid">
              <div className="worker-image">
                <img src="/grid1-plumber.jpg" alt="Service Expert" />
              </div>
              <div className="service-illustration">
                <img src="/grid2-electrician.jpg" alt="Plumbing Services" />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Service Categories */}
          <div className="hero-right">
            <div className="search-header">
              <span>What are you looking for?</span>
            </div>

            <div className="service-grid">
              {serviceCategories.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={service.key}
                    className={`service-box ${selectedCategory === service.key ? 'active' : ''}`}
                    onClick={() => handleCategoryClick(service.key)}
                  >
                    <div className="service-icon">
                      <IconComponent />
                    </div>
                    <p>{service.label}</p>
                  </div>
                );
              })}
            </div>

            {/* SUB-CATEGORIES MODAL */}
            {selectedCategory && (
              <div className="modal-overlay" onClick={() => setSelectedCategory(null)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <button className="modal-close" onClick={() => setSelectedCategory(null)}>
                    ×
                  </button>
                  <h3>{categories[selectedCategory].name}</h3>
                  <div className="subcategory-grid">
                    {categories[selectedCategory].subcategories.map((sub, index) => (
                      <div
                        key={index}
                        className="subcategory-card"
                        onClick={() => {
                          if (sub.route) {
                            router.push(sub.route);
                          }
                        }}
                      >
                        <div className="subcategory-icon">{sub.icon}</div>
                        <p>{sub.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STATS */}
            <div className="stats">
              <div className="stat-box">
                <h3>4.8★</h3>
                <p className="stat-label purple">SERVICE RATING</p>
              </div>
              <div className="stat-box">
                <h3>100K+</h3>
                <p className="stat-label blue">HAPPY CUSTOMERS</p>
              </div>
              <div className="stat-box">
                <h3>5K+</h3>
                <p className="stat-label orange">EXPERT PARTNERS</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
