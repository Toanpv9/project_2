// src/pages/RentPropertyPage.jsx
import React from 'react';
import useRentProperties from '../hooks/useRentProperties';
import RentPropertyCard from '../components/RentPropertyCard';

const RentPropertyPage = () => {
  const { rents, loading, error, refetch } = useRentProperties();

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <h1 className="heading text-primary mb-4">Rental Listings</h1>
            <p className="text-black-50 mb-0">Browse rental properties available for lease.</p>
          </div>
        </div>

        {loading && <div className="text-center"><div className="spinner-border text-primary" role="status"></div><p>Loading rentals...</p></div>}
        {error && <div className="alert alert-danger">{error} <button className="btn btn-sm btn-link" onClick={refetch}>Retry</button></div>}

        {!loading && !error && (
          <>
            <div className="row">
              {rents.length > 0 ? rents.map((r, idx) => <RentPropertyCard key={r.id} property={r} />) : (
                <div className="col-12 text-center p-5">
                  <h4 className="text-muted">No rental listings found</h4>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default RentPropertyPage;
