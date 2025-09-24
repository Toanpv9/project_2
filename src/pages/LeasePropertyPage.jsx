import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RentPropertyForm from '../components/RentPropertyForm';
import useCreateRentPost from '../hooks/useCreateRentPost';
import { isAuthenticated, getUserRoles, ROLES } from '../utils/auth';

const LeasePropertyPage = () => {
  const navigate = useNavigate();
  const { createRent, loading } = useCreateRentPost();

  useEffect(() => {
    if (!isAuthenticated()) {
      alert('Please login to create a rental post.');
      navigate('/login');
    } else {
      // only allow non-admin users to post
      const roles = getUserRoles();
      if (roles.includes(ROLES.ADMIN)) {
        alert('Admin users are not allowed to create rental posts.');
        navigate('/');
      }
    }
  }, [navigate]);

  const handleSubmit = async (payload) => {
    try {
      await createRent(payload);
      alert('Your rental post was submitted and is pending review.');
      navigate('/rent-property');
    } catch (err) {
      alert('Failed to submit: ' + (err.message || ''));
    }
  };

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center text-center mb-4">
          <div className="col-lg-8">
            <h1 className="heading text-primary mb-3">Create Rental Listing</h1>
            <p className="text-black-50">
              Fill the details below. Your listing will be reviewed by admin before publishing.
            </p>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <RentPropertyForm onSubmit={handleSubmit} />
            {loading && <p className="text-muted mt-3">Submitting...</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeasePropertyPage;
