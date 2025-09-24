import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { isAuthenticated, getAuthToken, getUserFromToken } from '../utils/auth';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    const currentUser = getUserFromToken();
    setUser(currentUser);
    fetchFavorites();
  }, [navigate]);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = getAuthToken();
      const response = await fetch(`${API_BASE}/api/favorites`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          navigate('/login');
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setFavorites(data);
    } catch (err) {
      console.error('Error fetching favorites:', err);
      setError('Failed to load your favorite properties');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (propertyId) => {
    try {
      const token = getAuthToken();
      const response = await fetch(`${API_BASE}/api/favorites/remove`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ postId: parseInt(propertyId) }),
      });

      if (response.ok) {
        setFavorites(prev => prev.filter(property => property.id !== propertyId));
      }
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  const handleClearAllFavorites = async () => {
    if (!window.confirm('Are you sure you want to remove all properties from your favorites?')) {
      return;
    }

    try {
      const token = getAuthToken();
      const response = await fetch(`${API_BASE}/api/favorites/clear`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        setFavorites([]);
      }
    } catch (error) {
      console.error('Error clearing favorites:', error);
    }
  };

  if (loading) {
    return (
      <div className="favorites-page">
        <div className="container" style={{ paddingTop: 120, paddingBottom: 80 }}>
          <div className="loading-section">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading your favorite properties...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="favorites-page">
        <div className="container" style={{ paddingTop: 120, paddingBottom: 80 }}>
          <div className="error-section">
            <h3 className="text-danger mb-3">Error</h3>
            <p className="text-muted mb-4">{error}</p>
            <button className="btn btn-primary" onClick={fetchFavorites}>
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <div className="container" style={{ paddingTop: 120, paddingBottom: 80 }}>
        <div className="page-header mb-5">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h1 className="page-title">My Favorite Properties</h1>
              {user && (
                <p className="text-muted mb-0">
                  Welcome back, {user.name || user.email}
                </p>
              )}
              <p className="text-muted">
                {favorites.length} {favorites.length === 1 ? 'property' : 'properties'} saved
              </p>
            </div>
            <div className="col-md-4 text-md-end">
              <button 
                className="btn btn-outline-primary me-2"
                onClick={() => navigate('/buy-property')}
              >
                Browse Properties
              </button>
              {favorites.length > 0 && (
                <button 
                  className="btn btn-outline-danger"
                  onClick={handleClearAllFavorites}
                >
                  Clear All
                </button>
              )}
            </div>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon mb-4">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                <circle cx="12" cy="12" r="4"/>
              </svg>
            </div>
            <h3 className="empty-title">No favorite properties yet</h3>
            <p className="empty-description">
              Start exploring our amazing properties and save the ones you love by clicking the heart icon.
            </p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/buy-property')}
            >
              Explore Properties
            </button>
          </div>
        ) : (
          <div className="favorites-grid">
            <div className="row">
              {favorites.map((property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  index={index}
                  onFavoriteClick={handleRemoveFavorite}
                  isFavorited={true}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .favorites-page {
          min-height: 100vh;
          background-color: #f8fafc;
        }

        .page-header {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .page-title {
          font-size: 2.2rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 10px;
        }

        .loading-section,
        .error-section {
          text-align: center;
          padding: 60px 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .empty-state {
          text-align: center;
          padding: 80px 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .empty-icon {
          color: #cbd5e1;
          opacity: 0.7;
        }

        .empty-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #64748b;
          margin-bottom: 15px;
        }

        .empty-description {
          color: #94a3b8;
          margin-bottom: 30px;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }

        .favorites-grid {
          margin-top: 30px;
        }

        /* Force PropertyCard visibility - target elements directly */
        .favorites-grid .property-item {
          opacity: 1 !important;
          visibility: visible !important;
          display: flex !important;
          background: white !important;
          border: 1px solid #e5e7eb !important;
        }

        /* Ensure column layout works properly */
        .favorites-grid .col-lg-4,
        .favorites-grid .col-md-6 {
          opacity: 1 !important;
          visibility: visible !important;
          display: block !important;
          flex: none !important;
        }

        /* Force image visibility */
        .favorites-grid img {
          opacity: 1 !important;
          visibility: visible !important;
          display: block !important;
        }

        /* Force text visibility */
        .favorites-grid h1,
        .favorites-grid h2,
        .favorites-grid h3,
        .favorites-grid h4,
        .favorites-grid h5,
        .favorites-grid h6,
        .favorites-grid p,
        .favorites-grid span,
        .favorites-grid div {
          color: inherit !important;
          opacity: 1 !important;
          visibility: visible !important;
        }

        @media (max-width: 768px) {
          .page-header {
            padding: 20px;
          }
          
          .page-title {
            font-size: 1.8rem;
          }
          
          .empty-state {
            padding: 60px 20px;
          }
          
          .btn {
            width: 100%;
            margin-bottom: 10px;
          }
          
          .col-md-4 .btn {
            width: auto;
            margin-bottom: 5px;
          }
        }
      `}</style>
    </div>
  );
};

export default FavoritesPage;