'use client';
import './MostBookedSection.css';
import { useCart } from '@/context/CartContext';
import { toast } from 'react-toastify';
import { ShoppingCart } from 'lucide-react';

const services = [
    {
        id: 'booked-1',
        image: 'https://images.unsplash.com/photo-1631545806609-4b0e36d4d7a2?w=400&h=300&fit=crop',
        title: 'AC Gas Refilling',
        priceRange: 'Starts at ₹1,299',
        price: 1299
    },
    {
        id: 'booked-2',
        image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop',
        title: 'Bathroom Deep Cleaning',
        priceRange: 'Starts at ₹499',
        price: 499
    },
    {
        id: 'booked-3',
        image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=300&fit=crop',
        title: 'Switch Repair',
        priceRange: 'Starts at ₹99',
        price: 99
    },
    {
        id: 'booked-4',
        image: 'https://images.unsplash.com/photo-1607400201515-c2c41c07d307?w=400&h=300&fit=crop',
        title: 'Flush Repair',
        priceRange: 'Starts at ₹149',
        price: 149
    },
    {
        id: 'booked-5',
        image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&h=300&fit=crop',
        title: 'Spin Issue Fix',
        priceRange: 'Starts at ₹599',
        price: 599
    }
];

export default function MostBookedSection() {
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
        <section className="most-booked-section">
            <div className="most-booked-container">
                <div className="most-booked-header">
                    <h2 className="section-title">Most Booked Services</h2>
                    <a href="#" className="view-all">View All</a>
                </div>
                <div className="most-booked-scroll">
                    {services.map((service, index) => (
                        <div key={index} className="booked-card">
                            <div className="booked-image">
                                <img src={service.image} alt={service.title} />
                            </div>
                            <div className="booked-content">
                                <h3>{service.title}</h3>
                                <p className="price-range">{service.priceRange}</p>
                                <button className="add-to-cart" onClick={() => handleAddToCart(service)}>
                                    <ShoppingCart size={16} /> Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
