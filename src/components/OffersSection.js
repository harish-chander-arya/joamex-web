'use client';
import { useState, useEffect, useRef } from 'react';
import './OffersSection.css';
import { useCart } from '@/context/CartContext';
import { toast } from 'react-toastify';
import { ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';

const offers = [
    {
        id: 'offer-1',
        name: 'First Booking Discount',
        title: 'Flat ₹200 OFF',
        subtitle: 'On your first booking',
        buttonText: 'Book Now →',
        bgColor: '#E3F2FD',
        textColor: '#1976D2',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
        price: 200,
        badge: 'FLASH SALE'
    },
    {
        id: 'offer-2',
        name: 'AC Service & Repair',
        title: 'Up to 30% OFF',
        subtitle: 'AC Service & Repair',
        buttonText: 'Explore →',
        bgColor: '#E8F5E9',
        textColor: '#388E3C',
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop',
        price: 499,
        badge: 'HOT DEAL'
    },
    {
        id: 'offer-3',
        name: 'Electrician Service',
        title: 'Electrician',
        subtitle: 'Starts at just ₹99',
        buttonText: 'Book Now →',
        bgColor: '#FFF3E0',
        textColor: '#F57C00',
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop',
        price: 99,
        badge: 'BEST VALUE'
    },
    {
        id: 'offer-4',
        name: 'Salon for Women',
        title: 'Salon for Women',
        subtitle: 'Save up to 40% OFF',
        buttonText: 'Book Now →',
        bgColor: '#FCE4EC',
        textColor: '#C2185B',
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
        price: 599,
        badge: 'TRENDING'
    },
    {
        id: 'offer-5',
        name: 'Home Cleaning',
        title: 'Home Cleaning',
        subtitle: 'Up to 40% OFF on Deep Cleaning',
        buttonText: 'Book Now →',
        bgColor: '#F3E5F5',
        textColor: '#7B1FA2',
        image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
        price: 799,
        badge: 'POPULAR'
    },
    {
        id: 'offer-6',
        name: 'Plumbing Service',
        title: 'Plumbing',
        subtitle: 'Expert Plumbers at ₹149',
        buttonText: 'Book Now →',
        bgColor: '#E0F2F1',
        textColor: '#00796B',
        image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&h=300&fit=crop',
        price: 149,
        badge: 'NEW'
    }
];

export default function OffersSection() {
    const { addToCart } = useCart();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const carouselRef = useRef(null);

    // Auto-slide effect
    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            nextSlide();
        }, 3000); // Change slide every 3 seconds

        return () => clearInterval(interval);
    }, [currentIndex, isAutoPlaying]);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === offers.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? offers.length - 1 : prevIndex - 1
        );
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    const handleAddToCart = (offer) => {
        addToCart({
            id: offer.id,
            name: offer.name,
            price: offer.price,
            image: offer.image
        });
        toast.success(`${offer.name} added to cart!`, {
            position: "bottom-right",
            autoClose: 2000,
        });
    };

    return (
        <section className="offers-section">
            <div className="offers-container">
                <h2 className="offers-title">Exclusive Offers</h2>

                <div
                    className="carousel-wrapper"
                    onMouseEnter={() => setIsAutoPlaying(false)}
                    onMouseLeave={() => setIsAutoPlaying(true)}
                >
                    {/* Previous Button */}
                    <button className="carousel-nav prev" onClick={prevSlide}>
                        <ChevronLeft size={24} />
                    </button>

                    {/* Carousel Track */}
                    <div className="carousel-track" ref={carouselRef}>
                        <div
                            className="carousel-inner"
                            style={{
                                transform: `translateX(-${currentIndex * (100 / 3)}%)`,
                                transition: 'transform 0.5s ease-in-out'
                            }}
                        >
                            {offers.map((offer, index) => (
                                <div
                                    key={index}
                                    className="offer-card"
                                    style={{ backgroundColor: offer.bgColor }}
                                >
                                    {offer.badge && (
                                        <div className="offer-badge">{offer.badge}</div>
                                    )}
                                    <div className="offer-image">
                                        <img src={offer.image} alt={offer.title} />
                                    </div>
                                    <div className="offer-content">
                                        <h3 style={{ color: offer.textColor }}>{offer.title}</h3>
                                        <p>{offer.subtitle}</p>
                                        <p className="offer-price">₹{offer.price}</p>
                                        <div className="offer-actions">
                                            <button
                                                className="offer-button"
                                                style={{
                                                    backgroundColor: offer.textColor,
                                                    color: '#fff'
                                                }}
                                            >
                                                {offer.buttonText}
                                            </button>
                                            <button
                                                className="add-to-cart-btn"
                                                onClick={() => handleAddToCart(offer)}
                                                title="Add to Cart"
                                            >
                                                <ShoppingCart size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Next Button */}
                    <button className="carousel-nav next" onClick={nextSlide}>
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Dots Indicator */}
                <div className="carousel-dots">
                    {offers.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
