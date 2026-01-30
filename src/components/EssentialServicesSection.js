'use client';
import './EssentialServicesSection.css';
import { useCart } from '@/context/CartContext';
import { toast } from 'react-toastify';
import { ShoppingCart } from 'lucide-react';

const services = [
    {
        id: 'essential-1',
        icon: '🧊',
        title: 'Refrigerator',
        subtitle: 'Repair & Gas refill',
        iconBg: '#E3F2FD',
        image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&h=300&fit=crop',
        price: 899
    },
    {
        id: 'essential-2',
        icon: '🔥',
        title: 'Geyser',
        subtitle: 'Service & Installation',
        iconBg: '#FFF3E0',
        image: 'https://images.unsplash.com/photo-1607400201515-c2c41c07d307?w=400&h=300&fit=crop',
        price: 699
    },
    {
        id: 'essential-3',
        icon: '💧',
        title: 'RO Water Purifier',
        subtitle: 'Repair & Service',
        iconBg: '#E3F2FD',
        image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
        price: 799
    },
    {
        id: 'essential-4',
        icon: '🔥',
        title: 'Gas Stove',
        subtitle: 'Sales & Servicing',
        iconBg: '#FCE4EC',
        image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=300&fit=crop',
        price: 599
    }
];

export default function EssentialServicesSection() {
    const { addToCart } = useCart();

    const handleAddToCart = (service) => {
        addToCart({
            id: service.id,
            name: service.title,
            price: service.price,
            image: service.image
        });
        toast.success(`${service.title} added to cart!`, {
            position: "bottom-right",
            autoClose: 2000,
        });
    };

    return (
        <section className="essential-services-section">
            <div className="essential-services-container">
                <h2 className="section-title">Essential Services</h2>
                <div className="essential-services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="essential-card">
                            <div className="essential-image">
                                <img src={service.image} alt={service.title} />
                            </div>
                            <div
                                className="essential-icon"
                                style={{ backgroundColor: service.iconBg }}
                            >
                                {service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.subtitle}</p>
                            <p className="essential-price">₹{service.price}</p>
                            <button className="essential-cart-btn" onClick={() => handleAddToCart(service)}>
                                <ShoppingCart size={16} /> Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
