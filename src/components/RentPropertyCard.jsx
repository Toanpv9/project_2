// src/components/RentPropertyCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const RentPropertyCard = ({ property }) => {
  const navigate = useNavigate();

  const toDetail = () => navigate(`/rent/${property.id}`);

  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="property-item" style={{ background: 'white', borderRadius: 10, border: '1px solid #e9ecef', overflow: 'hidden' }}>
        <a className="img d-block" onClick={toDetail} style={{ cursor: 'pointer' }}>
          <img src={property.imageUrl || property.image || '/assets/images/img_1.jpg'} alt={property.title} className="img-fluid" style={{ height: '220px', width: '100%', objectFit: 'cover' }} />
        </a>
        <div className="property-content p-3">
          <div className="price mb-2">
            <span>{property.price ? `$${Number(property.price).toLocaleString()}` : 'Contact'}</span>
          </div>
          <div>
            <span className="d-block mb-2 text-black-50">{property.address || property.location || 'No address'}</span>
            <span className="city d-block mb-3">{property.provinceName || ''}</span>
            <div className="specs d-flex mb-3">
              <span className="me-3">{property.bedrooms ? `${property.bedrooms} beds` : ''}</span>
              <span>{property.bathrooms ? `${property.bathrooms} baths` : ''}</span>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <button className="btn btn-outline-primary btn-sm" onClick={toDetail}>See details</button>
              <small className="text-muted">{property.area ? `${property.area} sqft` : ''}</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RentPropertyCard;
