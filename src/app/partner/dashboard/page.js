'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import './partner-premium.css';
import {
    FaWallet, FaCalendarAlt, FaStar, FaUser, FaBox, FaLayerGroup, FaImage, FaTicketAlt,
    FaSearch, FaBell, FaMoon, FaPlus, FaFilter, FaSort, FaEllipsisV, FaCheckCircle,
    FaClock, FaSpinner, FaArrowUp, FaCreditCard, FaFileInvoiceDollar, FaList, FaUserCircle
} from 'react-icons/fa';

export default function PartnerDashboardPremium() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [partner, setPartner] = useState(null);
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [activeBookingTab, setActiveBookingTab] = useState('All Bookings');

    const [errorMsg, setErrorMsg] = useState('');
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        if (partner && partner.serviceCategory) {
            // Fetch Bookings for this partner's category
            const fetchBookings = async () => {
                try {
                    const res = await fetch(`/api/bookings?role=partner&category=${encodeURIComponent(partner.serviceCategory)}`);
                    const data = await res.json();
                    if (data.success) {
                        // Transform DB data to UI format if needed
                        const formattedBookings = data.bookings.map(b => ({
                            id: '#' + b._id.substring(b._id.length - 6).toUpperCase(), // Short ID
                            customer: b.userDetails?.name || 'Guest User',
                            service: b.items[0]?.name || b.category,
                            time: `${b.scheduledDate || ''} ${b.scheduledTimeSlot || ''}`.trim() || 'Scheduled',
                            status: b.status,
                            icon: b.category === 'Plumber' ? '🔧' : b.category === 'Electrician' ? '⚡' : '🧹'
                        }));
                        setBookings(formattedBookings);
                    }
                } catch (err) {
                    console.error('Error fetching bookings:', err);
                }
            };
            fetchBookings();
        }
    }, [partner]);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch('/api/partner/me');
                const data = await res.json();
                if (data.success) {
                    setPartner(data.partner);
                } else {
                    console.warn('Profile fetch failed:', data.message);
                    setErrorMsg(data.message);
                }
            } catch (error) {
                console.error('Fetch error:', error);
                setErrorMsg('Network or Server Error');
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleLogout = async () => {
        try {
            await fetch('/api/partner/logout', { method: 'POST' });
            router.push('/partner/login');
        } catch (error) {
            console.error('Logout failed');
        }
    };

    if (loading) return <div className="loading-screen" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FaSpinner className="spin" style={{ fontSize: '2rem', animation: 'spin 1s linear infinite' }} /></div>;

    if (!partner) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>Something went wrong.</h2>
                <p>Could not load profile data.</p>
                {errorMsg && <p style={{ color: 'red', marginTop: '10px' }}>Error: {errorMsg}</p>}
                <button onClick={handleLogout} style={{ padding: '10px 20px', marginTop: '20px', cursor: 'pointer' }}>Go to Login (Reset)</button>
            </div>
        );
    }

    // --- WAITING SCREEN ---
    if (partner.status !== 'Verified' && partner.status !== 'Active') {
        const isRejected = partner.status === 'Rejected';
        return (
            <div className="waiting-container" style={{
                height: '100vh',
                width: '100vw',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#F8FAFC',
                position: 'fixed',
                top: 0,
                left: 0,
                zIndex: 9999
            }}>
                <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', textAlign: 'center', maxWidth: '500px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem', color: isRejected ? '#EF4444' : '#2563EB' }}>
                        {isRejected ? '✕' : <FaClock />}
                    </div>
                    <h2 style={{ marginTop: '0', color: '#1F2937' }}>Verification Status: <span style={{ color: isRejected ? '#EF4444' : '#F59E0B' }}>{partner.status}</span></h2>
                    <p style={{ color: '#64748b', lineHeight: '1.6' }}>
                        {isRejected ? "Your application was not approved. Please contact support." : "Thanks for registering! We are reviewing your documents. Once verified, you'll get full access to the dashboard."}
                    </p>
                    <button onClick={handleLogout} style={{ marginTop: '2rem', padding: '0.75rem 1.5rem', background: '#e2e8f0', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Logout</button>
                    {!isRejected && <button onClick={() => window.location.reload()} style={{ marginTop: '1rem', marginLeft: '1rem', padding: '0.75rem 1.5rem', background: '#2563EB', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Check Status</button>}
                </div>
            </div>
        );
    }

    // --- MOCK DATA ---
    const services = [
        { id: 1, title: 'Deep Cleaning', price: 99, status: 'Active', rating: 4.8, reviews: 120, image: '🧹' },
        { id: 2, title: 'Plumbing Checkup', price: 35, status: 'Active', rating: 4.5, reviews: 0, image: '🔧' },
        { id: 3, title: 'Electrician Visit', price: 45, status: 'Active', rating: 4.9, reviews: 42, image: '⚡' },
    ];

    const categories = [
        {
            id: 1, name: 'Home Renovation', type: 'Parent', status: true, subs: [
                { id: 11, name: 'Painting Services', status: true },
                { id: 12, name: 'Flooring & Tiling', status: true }
            ]
        },
        {
            id: 2, name: 'Plumbing & HVAC', type: 'Parent', status: true, subs: [
                { id: 21, name: 'Pipe Fittings', status: true },
                { id: 22, name: 'AC Service', status: false }
            ]
        }
    ];

    const offers = [
        { id: 1, name: 'Summer Deep Clean', discount: '20%', type: 'Percentage', valid: 'Jun 01 - Jun 15', status: 'Live' },
        { id: 2, name: 'First Time Electrician', discount: '$15.00', type: 'Flat', valid: 'May 10 - Jun 30', status: 'Live' },
        { id: 3, name: 'Spring Plumbing', discount: '10%', type: 'Percentage', valid: 'Apr 01 - Apr 30', status: 'Expired' }
    ];

    // --- ACTIVE DASHBOARD ---
    console.log('Rendering Active Dashboard for:', partner.fullName);

    return (
        <div className="dashboard-container">
            {/* SIDEBAR */}
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-logo">{partner.fullName?.charAt(0) || 'P'}</div>
                    <div>
                        <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>Service Partner</div>
                        <div style={{ fontSize: '0.7rem', color: '#2563EB', fontWeight: '600', letterSpacing: '0.5px' }}>VERIFIED PROVIDER</div>
                    </div>
                </div>

                <nav className="nav-links">
                    <a className={`nav-item ${activeTab === 'Dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('Dashboard')}>
                        <FaLayerGroup /> Dashboard
                    </a>
                    <a className={`nav-item ${activeTab === 'Categories' ? 'active' : ''}`} onClick={() => setActiveTab('Categories')}>
                        <FaBox /> Categories
                    </a>
                    <a className={`nav-item ${activeTab === 'Bookings' ? 'active' : ''}`} onClick={() => setActiveTab('Bookings')}>
                        <FaCalendarAlt /> Bookings
                    </a>
                    <a className={`nav-item ${activeTab === 'Offers' ? 'active' : ''}`} onClick={() => setActiveTab('Offers')}>
                        <FaTicketAlt /> Offers
                    </a>
                    <a className={`nav-item ${activeTab === 'Banners' ? 'active' : ''}`} onClick={() => setActiveTab('Banners')}>
                        <FaImage /> Banners
                    </a>
                    <a className={`nav-item ${activeTab === 'Earnings' ? 'active' : ''}`} onClick={() => setActiveTab('Earnings')}>
                        <FaWallet /> Earnings
                    </a>
                </nav>

                <button className="profile-btn" onClick={() => router.push('/partner/profile')}>View My Profile</button>
            </aside>

            {/* MAIN CONTENT */}
            <main className="main-content">
                {/* HEADER */}
                <header className="top-header">
                    <h1 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{activeTab} Overview</h1>
                    <div className="header-actions">
                        <div className="search-bar">
                            <FaSearch color="#9CA3AF" />
                            <input type="text" placeholder="Search metrics..." />
                        </div>
                        <div className="icon-btn"><FaBell /></div>
                        <div className="icon-btn" onClick={handleLogout} title="Logout"><FaUser /></div>
                    </div>
                </header>

                {/* --- DASHBOARD TAB --- */}
                {activeTab === 'Dashboard' && (
                    <>
                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-top">
                                    <div className="stat-icon" style={{ background: '#EFF6FF', color: '#2563EB' }}><FaBox /></div>
                                </div>
                                <div className="stat-label">Total Services</div>
                                <div className="stat-value">24</div>
                                <div className="stat-trend trend-up">↑ 5% from last month</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-top">
                                    <div className="stat-icon" style={{ background: '#F0FDF4', color: '#16A34A' }}><FaCalendarAlt /></div>
                                </div>
                                <div className="stat-label">Total Bookings</div>
                                <div className="stat-value">156</div>
                                <div className="stat-trend trend-down">↓ 2% vs previous</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-top">
                                    <div className="stat-icon" style={{ background: '#FEF3C7', color: '#D97706' }}><FaStar /></div>
                                </div>
                                <div className="stat-label">Avg Rating</div>
                                <div className="stat-value">4.9</div>
                                <div className="stat-trend">(120 Reviews)</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-top">
                                    <div className="stat-icon" style={{ background: '#ECFEFF', color: '#0891B2' }}><FaWallet /></div>
                                </div>
                                <div className="stat-label">Monthly Revenue</div>
                                <div className="stat-value">$4,250</div>
                                <div className="stat-trend trend-up">↑ 8.4% target achieved</div>
                            </div>
                        </div>

                        <div className="section-header">
                            <div>
                                <h3 className="section-title">Live Service Catalog</h3>
                                <p style={{ color: '#6B7280', fontSize: '0.9rem', marginTop: '0.25rem' }}>Manage your active marketplace listings</p>
                            </div>
                            <div className="filter-group">
                                <button className="filter-btn"><FaFilter /> Filter</button>
                                <button className="filter-btn"><FaSort /> Sort</button>
                            </div>
                        </div>

                        <div className="catalog-grid">
                            {services.map(service => (
                                <div className="service-card" key={service.id}>
                                    <div className="card-img-container">
                                        <div style={{ fontSize: '3rem' }}>{service.image}</div>
                                        {service.id === 1 && <span style={{ position: 'absolute', top: 12, left: 12, background: '#2563EB', color: 'white', fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>EXCLUSIVE</span>}
                                    </div>
                                    <div className="card-body">
                                        <div className="service-title">
                                            {service.title}
                                            <FaEllipsisV style={{ color: '#9CA3AF', cursor: 'pointer' }} />
                                        </div>
                                        <p className="service-desc">Professional service provided by verified expert. Includes all safety checks.</p>
                                        <div style={{ fontSize: '0.9rem', marginBottom: '0.5rem', display: 'flex', gap: '1rem' }}>
                                            <span style={{ color: '#10B981', fontWeight: 600 }}>● {service.status}</span>
                                            <span style={{ color: '#F59E0B' }}>★ {service.rating} ({service.reviews})</span>
                                        </div>
                                        <div className="service-meta">
                                            <div className="service-price">${service.price}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <div className="create-new-card">
                                <div className="create-icon"><FaPlus /></div>
                                <div style={{ fontWeight: 600 }}>Create New Service</div>
                                <div style={{ fontSize: '0.85rem', color: '#6B7280', marginTop: '0.5rem', textAlign: 'center' }}>Increase earnings by<br />adding more categories</div>
                            </div>
                        </div>
                    </>
                )}

                {/* --- CATEGORIES TAB (Redesigned) --- */}
                {activeTab === 'Categories' && (
                    <div className="category-container-full">
                        <div className="section-header">
                            <div>
                                <h3 className="section-title">Partner Category & Hierarchy Manager</h3>
                                <p style={{ color: '#6B7280', fontSize: '0.9rem' }}>Dashboard / <span style={{ color: '#2563EB' }}>Category Management</span></p>
                                <p style={{ color: '#9CA3AF', fontSize: '0.85rem', marginTop: '4px' }}>Organize and manage your service catalog hierarchy.</p>
                            </div>
                            <button className="profile-btn" style={{ width: 'auto' }}>+ Create New Category</button>
                        </div>

                        {categories.map(cat => (
                            <div key={cat.id} className={`category-card-parent ${!cat.status ? 'category-inactive' : ''}`}>
                                <div className="cat-header-row">
                                    <div className="cat-info-group">
                                        <div className="cat-icon-box">{cat.icon}</div>
                                        <div>
                                            <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#1F2937' }}>
                                                {cat.name}
                                                <span style={{ marginLeft: '8px', fontSize: '0.65rem', background: '#DCFCE7', color: '#166534', padding: '2px 8px', borderRadius: '12px', fontWeight: 700, textTransform: 'uppercase' }}>PARENT</span>
                                            </div>
                                            <div style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: '2px', fontStyle: 'italic' }}>
                                                {cat.subs?.length || 0} Sub-categories • {cat.subs?.reduce((acc, s) => acc + (s.coCats?.length || 0), 0) || 0} Co-categories
                                            </div>
                                        </div>
                                    </div>
                                    <div className="cat-controls">
                                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6B7280' }}>STATUS</span>
                                        <label className="switch">
                                            <input type="checkbox" checked={cat.status} readOnly />
                                            <span className="slider"></span>
                                        </label>
                                        <div className="icon-action"><FaEllipsisV /></div>
                                        <div className="icon-action"><FaLayerGroup /></div>
                                    </div>
                                </div>

                                {cat.expanded && ( // Assume expanded is true for demo
                                    <div className="cat-children-container">
                                        <div className="cat-vertical-line"></div>

                                        {cat.subs?.map(sub => (
                                            <div key={sub.id} className="sub-cat-wrapper">
                                                <div className="sub-cat-card">
                                                    <div className="cat-info-group">
                                                        <div className="sub-cat-icon">{sub.icon || <FaBox />}</div>
                                                        <div style={{ fontWeight: 600, color: '#374151' }}>{sub.name}</div>
                                                    </div>
                                                    <div className="cat-controls">
                                                        <label className="switch" style={{ transform: 'scale(0.85)' }}>
                                                            <input type="checkbox" checked={sub.status} readOnly />
                                                            <span className="slider"></span>
                                                        </label>
                                                        <button className="text-btn-blue">+ Add Co-category</button>
                                                        <div className="icon-action-small">✎</div>
                                                        <div className="icon-action-small">🗑</div>
                                                    </div>
                                                </div>

                                                {/* Co-Categories (Level 3) */}
                                                {sub.coCats && sub.coCats.length > 0 && (
                                                    <div className="co-cat-list">
                                                        <div className="co-cat-vertical-line"></div>
                                                        {sub.coCats.map(co => (
                                                            <div key={co.id} className="co-cat-item">
                                                                <span style={{ fontSize: '0.9rem', color: '#4B5563', fontWeight: 500 }}>{co.name}</span>
                                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                                    <label className="switch" style={{ transform: 'scale(0.75)' }}>
                                                                        <input type="checkbox" checked={co.status} readOnly />
                                                                        <span className="slider"></span>
                                                                    </label>
                                                                    <div style={{ color: '#9CA3AF', cursor: 'pointer' }}>×</div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}

                                        {/* Add New Sub Placeholder */}
                                        <div className="add-sub-placeholder">
                                            <div className="add-icon-circle">+</div>
                                            <span>Add New Sub-category to {cat.name}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}

                        <div className="info-banner">
                            <div style={{ fontSize: '1.5rem', color: '#2563EB', marginRight: '1rem' }}>ⓘ</div>
                            <div>
                                <h4 style={{ margin: 0, color: '#1F2937' }}>About Category Hierarchies</h4>
                                <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#4B5563', lineHeight: 1.5 }}>
                                    Changes to category statuses will reflect instantly in the customer-facing app.
                                    <b> Parent</b> categories must be active for sub-categories to be visible.
                                    At least one <b>Co-category</b> must be active to enable service booking in that niche.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- BOOKINGS TAB --- */}
                {activeTab === 'Bookings' && (
                    <div className="bookings-view-container">
                        {/* 1. Top Stats for Bookings */}
                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-top">
                                    <div className="stat-icon" style={{ background: '#EFF6FF', color: '#2563EB' }}><FaCalendarAlt /></div>
                                    <div style={{ background: '#DBEAFE', padding: '4px', borderRadius: '6px' }}><FaList size={12} color="#2563EB" /></div>
                                </div>
                                <div className="stat-label">Today's Bookings</div>
                                <div className="stat-value">12 <span style={{ fontSize: '1rem', color: '#10B981', fontWeight: 600 }}>+3</span></div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-top">
                                    <div className="stat-icon" style={{ background: '#FFF7ED', color: '#EA580C' }}><FaFileInvoiceDollar /></div>
                                </div>
                                <div className="stat-label">Pending Requests</div>
                                <div className="stat-value">05 <span style={{ fontSize: '1rem', color: '#F59E0B', fontWeight: 600 }}>+2</span></div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-top">
                                    <div className="stat-icon" style={{ background: '#F0FDF4', color: '#16A34A' }}><FaCheckCircle /></div>
                                </div>
                                <div className="stat-label">Total Completed</div>
                                <div className="stat-value">248 <span style={{ fontSize: '1rem', color: '#10B981', fontWeight: 600 }}>+14%</span></div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-top">
                                    <div className="stat-icon" style={{ background: '#FAF5FF', color: '#9333EA' }}><FaStar /></div>
                                </div>
                                <div className="stat-label">Avg Rating</div>
                                <div className="stat-value">4.9 <span style={{ fontSize: '0.85rem', color: '#6B7280', fontWeight: 400 }}>(120 reviews)</span></div>
                            </div>
                        </div>

                        {/* 2. Main Booking Content */}
                        <div className="section-header" style={{ alignItems: 'flex-end', marginTop: '1rem' }}>
                            <div>
                                <h3 className="section-title">Bookings & Schedule</h3>
                                <p style={{ color: '#6B7280', fontSize: '0.9rem', marginTop: '0.25rem' }}>Manage and track your service appointments in real-time.</p>
                            </div>
                            <div className="filter-group">
                                <button className="filter-btn" style={{ padding: '0.5rem' }}><FaList /></button>
                                <button className="filter-btn" style={{ padding: '0.5rem' }}><FaCalendarAlt /></button>
                                <div style={{ width: '1px', background: '#E5E7EB', margin: '0 5px' }}></div>
                                <button className="filter-btn"><FaFilter /> Filter</button>
                                <button className="filter-btn"><FaSort /> Sort</button>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="tabs-row" style={{ display: 'flex', gap: '20px', borderBottom: '1px solid #E5E7EB', marginBottom: '1.5rem' }}>
                            {['All Bookings', 'Confirmed', 'In-Progress', 'Completed', 'Cancelled'].map(tab => (
                                <div
                                    key={tab}
                                    onClick={() => setActiveBookingTab(tab)}
                                    style={{
                                        padding: '10px 0',
                                        cursor: 'pointer',
                                        borderBottom: activeBookingTab === tab ? '2px solid #2563EB' : '2px solid transparent',
                                        color: activeBookingTab === tab ? '#2563EB' : '#6B7280',
                                        fontWeight: activeBookingTab === tab ? 600 : 500,
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {tab}
                                </div>
                            ))}
                        </div>

                        {/* Table */}
                        <div className="table-container">
                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Booking ID</th>
                                        <th>Customer Name</th>
                                        <th>Service Type</th>
                                        <th>Scheduled Time</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings
                                        .filter(b => activeBookingTab === 'All Bookings' || b.status === activeBookingTab)
                                        .map((row, idx) => (
                                            <tr key={idx}>
                                                <td style={{ fontWeight: 600 }}>{row.id}</td>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#1F2937', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>
                                                            {row.customer.charAt(0)}
                                                        </div>
                                                        <span style={{ fontWeight: 500 }}>{row.customer}</span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4B5563' }}>
                                                        <span>{services.find(s => s.title === row.service)?.image || '🛠️'}</span> {row.service}
                                                    </div>
                                                </td>
                                                <td>
                                                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{row.time}</div>
                                                    <div style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>Scheduled</div>
                                                </td>
                                                <td>
                                                    <span className={`status-badge ${row.status === 'Completed' ? 'status-green' : row.status === 'In-Progress' ? 'status-yellow' : 'status-blue'}`}>
                                                        <span className="status-dot-inner" style={{ background: row.status === 'Completed' ? '#059669' : row.status === 'In-Progress' ? '#D97706' : '#2563EB', width: 6, height: 6, borderRadius: '50%', display: 'inline-block', marginRight: 6 }}></span>
                                                        {row.status}
                                                    </span>
                                                </td>
                                                <td><FaEllipsisV style={{ color: '#9CA3AF', cursor: 'pointer' }} /></td>
                                            </tr>
                                        ))}
                                    {bookings.filter(b => activeBookingTab === 'All Bookings' || b.status === activeBookingTab).length === 0 && (
                                        <tr>
                                            <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: '#6B7280' }}>
                                                No bookings found with status "{activeBookingTab}".
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#6B7280', fontSize: '0.85rem' }}>
                            <span>Showing 1 to 4 of 24 results</span>
                            <div style={{ display: 'flex', gap: '5px' }}>
                                <button style={{ border: '1px solid #E5E7EB', background: 'white', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>{'<'}</button>
                                <button style={{ border: '1px solid #2563EB', background: '#2563EB', color: 'white', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}>1</button>
                                <button style={{ border: '1px solid #E5E7EB', background: 'white', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}>2</button>
                                <button style={{ border: '1px solid #E5E7EB', background: 'white', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}>3</button>
                                <button style={{ border: '1px solid #E5E7EB', background: 'white', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>{'>'}</button>
                            </div>
                        </div>

                        {/* FAB */}
                        <button className="fab-btn" style={{ position: 'fixed', bottom: '30px', right: '30px', background: '#2563EB', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '30px', fontWeight: 600, boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.4)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', zIndex: 100 }}>
                            <FaPlus /> Add New Service
                        </button>
                    </div>
                )}

                {/* --- OFFERS TAB --- */}
                {activeTab === 'Offers' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                        <div className="table-container">
                            <table className="custom-table">
                                <thead><tr><th>Offer Name</th><th>Discount</th><th>Validity</th><th>Status</th></tr></thead>
                                <tbody>
                                    {offers.map(offer => (
                                        <tr key={offer.id}>
                                            <td style={{ fontWeight: 600 }}>{offer.name} <div style={{ fontSize: '0.8rem', color: '#6B7280' }}>{offer.type}</div></td>
                                            <td><span style={{ background: '#EFF6FF', color: '#2563EB', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>{offer.discount}</span></td>
                                            <td className="offer-validity"><span className="offer-dates">{offer.valid}</span><span>14 days remaining</span></td>
                                            <td><span className="status-dot" style={{ background: offer.status === 'Live' ? '#10B981' : '#9CA3AF' }}></span>{offer.status}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="editor-form">
                            <h3 style={{ marginTop: 0, marginBottom: '1.5rem' }}>Create New Offer</h3>
                            <div className="form-group">
                                <label className="form-label">Offer Title</label>
                                <input className="form-input" placeholder="e.g. Weekend Special" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Discount Value</label>
                                <input className="form-input" placeholder="20%" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Validity Period</label>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <input className="form-input" type="date" />
                                    <input className="form-input" type="date" />
                                </div>
                            </div>
                            <button className="profile-btn" style={{ marginTop: '1rem' }}>Activate Promotion</button>
                        </div>
                    </div>
                )}

                {/* --- BANNERS TAB --- */}
                {activeTab === 'Banners' && (
                    <div className="banner-editor-container">
                        <div className="editor-form">
                            <div className="section-header">
                                <div><h3 style={{ margin: 0 }}>New Campaign Banner</h3></div>
                                <div>
                                    <button className="filter-btn" style={{ display: 'inline-flex' }}>Save Draft</button>
                                    <button className="profile-btn" style={{ width: 'auto', marginLeft: '10px' }}>Publish New</button>
                                </div>
                            </div>
                            <div className="dash-upload-area">
                                <FaImage style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#9CA3AF' }} />
                                <p style={{ fontWeight: 600, color: '#374151' }}>Click to upload or drag and drop</p>
                                <p style={{ fontSize: '0.8rem' }}>Recommended: 1200 x 600px (JPG, PNG, max 2MB)</p>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Banner Title</label>
                                    <input className="form-input" placeholder="e.g. Summer Special 20% Off" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Placement</label>
                                    <select className="form-select"><option>Main Home Screen</option></select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Link to Category</label>
                                    <select className="form-select"><option>Deep Cleaning</option></select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Active Duration</label>
                                    <div style={{ display: 'flex', gap: '5px' }}>
                                        <input className="form-input" type="date" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="preview-pane">
                            <h4 style={{ marginBottom: '1rem' }}>App Live Preview</h4>
                            <div className="mobile-frame">
                                <div className="mobile-screen">
                                    <div className="mobile-notch"></div>
                                    <div style={{ padding: '10px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                                        <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#eee' }}></div>
                                        <div style={{ height: 10, width: 100, background: '#f0f0f0', borderRadius: 4 }}></div>
                                    </div>
                                    <div className="mobile-banner-preview">
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ fontWeight: 700, fontSize: '1.2rem', color: '#1E293B' }}>SUMMER REFRESH</div>
                                            <div style={{ color: '#475569' }}>Up to 20% off Deep Cleaning</div>
                                        </div>
                                    </div>
                                    <div className="mobile-app-grid">
                                        <div className="app-icon-mock"></div><div className="app-icon-mock"></div>
                                        <div className="app-icon-mock"></div><div className="app-icon-mock"></div>
                                        <div className="app-icon-mock"></div><div className="app-icon-mock"></div>
                                        <div className="app-icon-mock"></div><div className="app-icon-mock"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- EARNINGS TAB --- */}
                {activeTab === 'Earnings' && (
                    <div className="earnings-container">
                        {/* Top Stats Row */}
                        <div className="earnings-stats-grid">
                            <div className="balance-card-blue">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <div style={{ opacity: 0.9, fontSize: '0.9rem', marginBottom: '5px' }}>Available Balance</div>
                                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>$2,840.50</div>
                                    </div>
                                    <div style={{ opacity: 0.8 }}><FaWallet size={24} /></div>
                                </div>
                                <button className="withdraw-btn">Withdraw Funds</button>
                            </div>

                            <div className="stat-card-simple">
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <div>
                                        <div className="label">Total Lifetime Earnings</div>
                                        <div className="value">$14,250.00</div>
                                        <div className="trend positive">↑ 12.5% from last month</div>
                                    </div>
                                    <div className="icon-box-green"><FaArrowUp /></div>
                                </div>
                            </div>

                            <div className="stat-card-simple">
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <div>
                                        <div className="label">Platform Fees (15%)</div>
                                        <div className="value">$2,137.50</div>
                                        <div className="sub-text">Deducted from gross earnings</div>
                                    </div>
                                    <div className="icon-box-red">%</div>
                                </div>
                            </div>

                            <div className="stat-card-simple">
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <div>
                                        <div className="label">Pending Clearances</div>
                                        <div className="value">$850.00</div>
                                        <div className="sub-text">Next payout in 3 days</div>
                                    </div>
                                    <div className="icon-box-blue">⏳</div>
                                </div>
                            </div>
                        </div>

                        {/* Middle Row: Trends & Categories */}
                        <div className="earnings-mid-grid">
                            <div className="chart-panel">
                                <div className="panel-header">
                                    <h3>Revenue Trends</h3>
                                    <div className="time-toggles">
                                        <span className="active">Weekly</span>
                                        <span>Monthly</span>
                                        <span>Yearly</span>
                                    </div>
                                </div>
                                <div className="chart-placeholder">
                                    {/* Mock Chart Visualization */}
                                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '100%', paddingBottom: '20px' }}>
                                        <div style={{ width: '8%', height: '30%', background: '#E0E7FF', borderRadius: '6px' }}></div>
                                        <div style={{ width: '8%', height: '45%', background: '#E0E7FF', borderRadius: '6px' }}></div>
                                        <div style={{ width: '8%', height: '35%', background: '#E0E7FF', borderRadius: '6px' }}></div>
                                        <div style={{ width: '8%', height: '60%', background: '#E0E7FF', borderRadius: '6px' }}></div>
                                        <div style={{ width: '8%', height: '50%', background: '#E0E7FF', borderRadius: '6px' }}></div>
                                        <div style={{ width: '8%', height: '75%', background: '#C7D2FE', borderRadius: '6px' }}></div>
                                        <div style={{ width: '8%', height: '65%', background: '#2563EB', borderRadius: '6px' }}></div>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '0.75rem', color: '#9CA3AF' }}>
                                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                                    </div>
                                    <div style={{ marginTop: '15px', display: 'flex', gap: '15px', fontSize: '0.75rem', color: '#6B7280' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2563EB' }}></span> Net Partner Payout</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#E0E7FF' }}></span> Platform Commission</span>
                                    </div>
                                </div>
                            </div>

                            <div className="category-breakdown-panel">
                                <h3>Revenue by Category</h3>
                                <div className="breakdown-list">
                                    <div className="breakdown-item">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                            <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>Home Cleaning</span>
                                            <span style={{ fontWeight: 600 }}>$8,400 (45%)</span>
                                        </div>
                                        <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '45%', background: '#2563EB' }}></div></div>
                                    </div>
                                    <div className="breakdown-item">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                            <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>Plumbing</span>
                                            <span style={{ fontWeight: 600 }}>$3,562 (25%)</span>
                                        </div>
                                        <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '25%', background: '#3B82F6' }}></div></div>
                                    </div>
                                    <div className="breakdown-item">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                            <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>Electrical</span>
                                            <span style={{ fontWeight: 600 }}>$2,050 (20%)</span>
                                        </div>
                                        <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '20%', background: '#60A5FA' }}></div></div>
                                    </div>
                                    <div className="breakdown-item">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                            <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>Other Services</span>
                                            <span style={{ fontWeight: 600 }}>$1,425 (10%)</span>
                                        </div>
                                        <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '10%', background: '#93C5FD' }}></div></div>
                                    </div>
                                </div>
                                <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                    <span style={{ color: '#6B7280' }}>Total Gross Bookings</span>
                                    <span style={{ fontWeight: 700, color: '#1F2937' }}>124</span>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Row: Recent Payouts */}
                        <div className="payouts-section">
                            <div className="section-header" style={{ marginBottom: '1rem' }}>
                                <h3 className="section-title">Recent Payouts</h3>
                                <button className="text-btn-blue">Download CSV</button>
                            </div>
                            <div className="table-container">
                                <table className="custom-table">
                                    <thead>
                                        <tr>
                                            <th>Transaction ID</th>
                                            <th>Payout Date</th>
                                            <th>Bank Account</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { id: '#TRX-9482183', date: 'Oct 24, 2023', bank: '**** 4242', amount: '$1,240.00', status: 'Completed' },
                                            { id: '#TRX-9482182', date: 'Oct 17, 2023', bank: '**** 4242', amount: '$980.50', status: 'Completed' },
                                            { id: '#TRX-9482181', date: 'Oct 10, 2023', bank: '**** 4242', amount: '$1,105.20', status: 'In-Progress' },
                                        ].map((trx, idx) => (
                                            <tr key={idx}>
                                                <td style={{ color: '#6B7280' }}>{trx.id}</td>
                                                <td style={{ fontWeight: 500 }}>{trx.date}</td>
                                                <td style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FaCreditCard color="#9CA3AF" /> {trx.bank}</td>
                                                <td style={{ fontWeight: 700 }}>{trx.amount}</td>
                                                <td>
                                                    <span className={`status-badge ${trx.status === 'Completed' ? 'status-green' : 'status-blue'}`}>
                                                        {trx.status}
                                                    </span>
                                                </td>
                                                <td><FaFileInvoiceDollar style={{ color: '#9CA3AF', cursor: 'pointer' }} title="View Receipt" /></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <span className="text-btn-blue" style={{ cursor: 'pointer' }}>View all transaction history ›</span>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
