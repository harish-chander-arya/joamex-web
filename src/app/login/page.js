'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';
import { Mail, User, Phone, ArrowRight, Home } from 'lucide-react';
import '../auth.css';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/quick-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.user) {
        console.log('✅ Login successful, user data:', data.user);

        // Save to localStorage
        localStorage.setItem('user', JSON.stringify(data.user));
        window.dispatchEvent(new Event('user-updated'));
        console.log('💾 User saved to localStorage');

        toast.success('Login successful!');

        // Smart redirect
        const callbackUrl = searchParams.get('callbackUrl');
        if (callbackUrl) {
          console.log('🔀 Redirecting to callback:', callbackUrl);
          router.push(callbackUrl);
          return;
        }

        // Check cart
        const cartData = localStorage.getItem('cart');
        if (cartData) {
          try {
            const cart = JSON.parse(cartData);
            if (cart && cart.length > 0) {
              console.log('🛒 Cart has items, redirecting to /cart');
              router.push('/cart');
              return;
            }
          } catch (e) {
            console.error('Cart parse error:', e);
          }
        }

        console.log('👤 Redirecting to /profile');
        router.push('/profile');
      } else {
        console.error('❌ Login failed:', data.message);
        toast.error(data.message || 'Login failed');
      }
    } catch (err) {
      console.error('❌ Login error:', err);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page login-split">
      {/* LEFT SIDE */}
      <div className="login-left">
        <div className="brand-logo" onClick={() => router.push('/')} style={{ cursor: 'pointer' }}>
          <div className="logo-box">
            <Home size={20} color="white" />
          </div>
          <span>HomeServices</span>
        </div>

        <div className="left-content">
          <h1 className="left-title">Find the perfect help for your home.</h1>
          <p className="left-subtitle">Join thousands of homeowners who trust our marketplace for quality repairs, cleaning, and maintenance.</p>

          <div className="trusted-badge">
            <div className="avatars">
              <img src="https://i.pravatar.cc/150?u=1" alt="u1" />
              <img src="https://i.pravatar.cc/150?u=2" alt="u2" />
              <img src="https://i.pravatar.cc/150?u=3" alt="u3" />
            </div>
            <span className="trusted-text">Trusted by 10k+ homeowners</span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <div className="auth-form-card">
          <div className="auth-header">
            <h1>Welcome back</h1>
            <p>Enter your details to continue</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={20} />
                <input
                  type="email"
                  name="email"
                  className="auth-input"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Full Name (Optional)</label>
              <div className="input-wrapper">
                <User className="input-icon" size={20} />
                <input
                  type="text"
                  name="fullName"
                  className="auth-input"
                  placeholder="Your name"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Phone Number (Optional)</label>
              <div className="input-wrapper">
                <Phone className="input-icon" size={20} />
                <input
                  type="tel"
                  name="phone"
                  className="auth-input"
                  placeholder="1234567890"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="auth-main-btn" disabled={loading}>
              {loading ? 'Logging in...' : 'Login / Sign Up'} <ArrowRight size={18} />
            </button>
          </form>

          <p className="auth-footer" style={{ marginTop: '20px', fontSize: '0.85rem', color: '#666' }}>
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
