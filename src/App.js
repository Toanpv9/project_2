import { useEffect, useState } from 'react';
import { debugAuth } from './utils/auth';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import { LoginPage, SignupPage } from './pages/AuthPage';
import BuyPropertyPage from './pages/BuyPropertyPage';
import SellPropertyPage from './pages/SellPropertyPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import MyPropertiesPage from './pages/MyPropertiesPage';
import OwnerPropertyDetailPage from './pages/OwnerPropertyDetailPage';
import FavoritesPage from './pages/FavoritesPage';
import AgentsPage from './pages/AgentsPage';
import AgentDetailPage from './pages/AgentDetailPage';
import AgentEstatesPage from './pages/AgentEstatesPage';
import AboutPage from './pages/AboutUs';
import ContactPage from './pages/ContactUs';
import ProtectedRoute from './components/ProtectedRoute';
import AgentProtectedRoute from './components/AgentProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';

// ⬇️ Route mới
import RentPropertyPage from './pages/RentPropertyPage';
import LeasePropertyPage from './pages/LeasePropertyPage';
import ReviewRentPostsPage from './pages/ReviewRentPostsPage';

window.debugAuth = debugAuth;

function App() {
  const [auth, setAuth] = useState({ token: null, email: null });
  const location = useLocation();

  const readAuthFromStorage = () => {
    const token = localStorage.getItem('authToken');
    const email = localStorage.getItem('authEmail');
    setAuth({ token: token || null, email: email || null });
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authEmail');
    setAuth({ token: null, email: null });
    window.dispatchEvent(new Event('auth:changed'));
  };

  useEffect(() => {
    readAuthFromStorage();
    const onAuthChanged = () => readAuthFromStorage();
    window.addEventListener('auth:changed', onAuthChanged);
    return () => window.removeEventListener('auth:changed', onAuthChanged);
  }, []);

  useEffect(() => {
    const hide = () => {
      const overlay = document.getElementById('overlayer');
      const loader = document.querySelector('.loader');
      if (overlay) overlay.style.display = 'none';
      if (loader) loader.style.display = 'none';
    };
    hide();
    const t = setTimeout(hide, 800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const initAOS = () => {
      if (window.AOS && typeof window.AOS.init === 'function') {
        window.AOS.init({
          duration: 300,
          easing: 'ease-out',
          once: true,
          offset: 150,
          debounceDelay: 0,
          throttleDelay: 0,
        });
      }
    };

    const initTinySliderIfNeeded = (selector, options) => {
      const container = document.querySelector(selector);
      if (!container) return;

      if (container.querySelector('.tns-item')) {
        const existingSlider = container.tns;
        if (existingSlider && typeof existingSlider.destroy === 'function') {
          existingSlider.destroy();
        }
        container.classList.remove('tns-slider', 'tns-gallery', 'tns-carousel');
        const tnsOuter = container.querySelector('.tns-outer');
        if (tnsOuter) {
          const tnsInner = tnsOuter.querySelector('.tns-inner');
          if (tnsInner) {
            const items = tnsInner.querySelectorAll('.tns-item');
            items.forEach(item => {
              item.classList.remove('tns-item');
              container.appendChild(item);
            });
            tnsOuter.remove();
          }
        }
      }

      if (window.tns && typeof window.tns === 'function') {
        try {
          window.tns(options);
        } catch (e) {
          console.warn('Slider initialization failed:', e);
        }
      }
    };

    const initSliders = () => {
      initTinySliderIfNeeded('.hero-slide', {
        container: '.hero-slide',
        mode: 'carousel',
        speed: 700,
        autoplay: true,
        controls: false,
        nav: false,
        autoplayButtonOutput: false,
        controlsContainer: '#hero-nav',
      });

      initTinySliderIfNeeded('.property-slider', {
        container: '.property-slider',
        mode: 'carousel',
        speed: 700,
        gutter: 30,
        items: 3,
        autoplay: true,
        autoplayButtonOutput: false,
        controlsContainer: '#property-nav',
        responsive: {
          0: { items: 1 },
          700: { items: 2 },
          900: { items: 3 },
        },
      });

      initTinySliderIfNeeded('.testimonial-slider', {
        container: '.testimonial-slider',
        mode: 'carousel',
        speed: 700,
        items: 3,
        gutter: 50,
        autoplay: true,
        autoplayButtonOutput: false,
        controlsContainer: '#testimonial-nav',
        responsive: {
          0: { items: 1 },
          700: { items: 2 },
          900: { items: 3 },
        },
      });
    };

    const cleanupSliders = () => {
      const sliders = ['.hero-slide', '.property-slider', '.testimonial-slider'];
      sliders.forEach(selector => {
        const container = document.querySelector(selector);
        if (container && container.tns && typeof container.tns.destroy === 'function') {
          container.tns.destroy();
        }
      });
    };

    const t = setTimeout(() => {
      initAOS();
      initSliders();
    }, 0);

    return () => {
      clearTimeout(t);
      cleanupSliders();
    };
  }, [location.pathname]);

  return (
    <>
      <Navbar auth={auth} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/buy-property" element={<BuyPropertyPage />} />
        <Route path="/sell-property" element={<SellPropertyPage />} />
        <Route path="/property/:id" element={<PropertyDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/agent/:id" element={<AgentDetailPage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/contact-us" element={<ContactPage />} />

        <Route
          path="/my-properties"
          element={
            <ProtectedRoute>
              <MyPropertiesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-property/:id"
          element={
            <ProtectedRoute>
              <OwnerPropertyDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/favorites"
          element={
            <ProtectedRoute>
              <FavoritesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/agent/estates"
          element={
            <AgentProtectedRoute>
              <AgentEstatesPage />
            </AgentProtectedRoute>
          }
        />

        {/* Route mới */}
        <Route path="/rent-property" element={<RentPropertyPage />} />
        <Route path="/lease-property" element={<LeasePropertyPage />} />
        <Route
          path="/admin/rent-review"
          element={
            <AdminProtectedRoute>
              <ReviewRentPostsPage />
            </AdminProtectedRoute>
          }
        />
      </Routes>

      <div id="overlayer"></div>
      <div className="loader"></div>
    </>
  );
}

function HomePage() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
    </div>
  );
}

export default App;
