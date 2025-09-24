// src/pages/AdminReviewRentPosts.jsx
import React from 'react';
import useAdminRentPosts from '../hooks/useAdminRentPosts';

const AdminReviewRentPosts = () => {
  const { posts, loading, error, approvePost, rejectPost, refetch } = useAdminRentPosts();

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row mb-4">
          <div className="col-12 text-center">
            <h1 className="heading text-primary">Review Rental Posts</h1>
            <p className="text-muted">Approve or reject rental posts submitted by users.</p>
          </div>
        </div>

        {loading && <div className="text-center"><div className="spinner-border text-primary"></div></div>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <div className="row">
            {posts.length === 0 && <div className="col-12 text-center p-4">No posts to review</div>}
            {posts.map(post => (
              <div key={post.id} className="col-lg-6 mb-4">
                <div className="p-3" style={{ background: 'white', borderRadius: 10, border: '1px solid #e9ecef' }}>
                  <h5>{post.title}</h5>
                  <p className="text-muted">{post.description}</p>
                  <p><strong>Status:</strong> {post.status}</p>
                  <div className="d-flex gap-2">
                    {post.status !== 'approved' && <button className="btn btn-success" onClick={() => approvePost(post.id).then(refetch)}>Approve</button>}
                    {post.status !== 'rejected' && <button className="btn btn-danger" onClick={() => rejectPost(post.id).then(refetch)}>Reject</button>}
                    <a className="btn btn-outline-secondary" href={`/admin/rents/${post.id}`} >View</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReviewRentPosts;
