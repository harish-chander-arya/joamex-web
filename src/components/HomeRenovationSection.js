'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import './HomeRenovationSection.css';

const services = [
    {
        icon: '🚿',
        title: 'Bathroom Renovation',
        iconBg: '#E3F2FD',
        image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=300&fit=crop',
        subcategories: [
            { name: 'Complete Bathroom Renovation', route: '/services/bathroom-renovation' },
            { name: 'Bathroom Tiling', route: '/services/bathroom-tiling' },
            { name: 'Bathroom Plumbing', route: '/plumber' },
            { name: 'Bathroom Fixtures', route: '/services/bathroom-fixtures' },
            { name: 'Shower Installation', route: '/services/shower-installation' }
        ]
    },
    {
        icon: '🎨',
        title: 'Painter',
        iconBg: '#FCE4EC',
        image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=300&fit=crop',
        subcategories: [
            { name: 'Interior Painting', route: '/services/interior-painting' },
            { name: 'Exterior Painting', route: '/services/exterior-painting' },
            { name: 'Wall Texture', route: '/services/wall-texture' },
            { name: 'Wallpaper Installation', route: '/services/wallpaper' },
            { name: 'Wood Polishing', route: '/services/wood-polishing' }
        ]
    },
    {
        icon: '💧',
        title: 'Waterproofing',
        iconBg: '#E8F5E9',
        image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
        subcategories: [
            { name: 'Roof Waterproofing', route: '/services/roof-waterproofing' },
            { name: 'Bathroom Waterproofing', route: '/services/bathroom-waterproofing' },
            { name: 'Terrace Waterproofing', route: '/services/terrace-waterproofing' },
            { name: 'Wall Waterproofing', route: '/services/wall-waterproofing' },
            { name: 'Basement Waterproofing', route: '/services/basement-waterproofing' }
        ]
    },
    {
        icon: '🏗️',
        title: 'Civil Works',
        iconBg: '#FFF3E0',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop',
        subcategories: [
            { name: 'Masonry Work', route: '/services/masonry' },
            { name: 'Plastering', route: '/services/plastering' },
            { name: 'Concrete Work', route: '/services/concrete-work' },
            { name: 'Demolition', route: '/services/demolition' },
            { name: 'Foundation Work', route: '/services/foundation' }
        ]
    },
    {
        icon: '🔲',
        title: 'Flooring / Tiling',
        iconBg: '#F3E5F5',
        image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=400&h=300&fit=crop',
        subcategories: [
            { name: 'Marble Flooring', route: '/services/marble-flooring' },
            { name: 'Tile Installation', route: '/services/tile-installation' },
            { name: 'Wooden Flooring', route: '/services/wooden-flooring' },
            { name: 'Vinyl Flooring', route: '/services/vinyl-flooring' },
            { name: 'Granite Flooring', route: '/services/granite-flooring' }
        ]
    }
];

export default function HomeRenovationSection() {
    const [selectedService, setSelectedService] = useState(null);
    const router = useRouter();

    const handleServiceClick = (service) => {
        setSelectedService(service);
    };

    const handleSubcategoryClick = (route) => {
        router.push(route);
        setSelectedService(null);
    };

    const closeModal = () => {
        setSelectedService(null);
    };

    return (
        <section className="home-renovation-section">
            <div className="home-renovation-container">
                <h2 className="section-title">Home Renovation</h2>
                <div className="home-renovation-grid">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="renovation-card"
                            onClick={() => handleServiceClick(service)}
                        >
                            <div className="renovation-image">
                                <img src={service.image} alt={service.title} />
                            </div>
                            <div
                                className="renovation-icon"
                                style={{ backgroundColor: service.iconBg }}
                            >
                                {service.icon}
                            </div>
                            <p>{service.title}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Subcategories Modal */}
            {selectedService && (
                <div className="subcategory-modal-overlay" onClick={closeModal}>
                    <div className="subcategory-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                <span className="modal-icon">{selectedService.icon}</span>
                                {selectedService.title}
                            </h3>
                            <button className="close-btn" onClick={closeModal}>✕</button>
                        </div>
                        <div className="modal-content">
                            <p className="modal-subtitle">Select a service:</p>
                            <div className="subcategory-list">
                                {selectedService.subcategories.map((sub, idx) => (
                                    <div
                                        key={idx}
                                        className="subcategory-item"
                                        onClick={() => handleSubcategoryClick(sub.route)}
                                    >
                                        <span className="subcategory-name">{sub.name}</span>
                                        <span className="arrow">→</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
