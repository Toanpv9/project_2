// src/components/RentPropertyForm.jsx
import React, { useState } from 'react';

const RentPropertyForm = ({ onSubmit, initial = {} }) => {
  const [title, setTitle] = useState(initial.title || '');
  const [description, setDescription] = useState(initial.description || '');
  const [price, setPrice] = useState(initial.price || '');
  const [area, setArea] = useState(initial.area || '');
  const [bedrooms, setBedrooms] = useState(initial.bedrooms || '');
  const [bathrooms, setBathrooms] = useState(initial.bathrooms || '');
  const [images, setImages] = useState(initial.images || ['']);

  const setImageAt = (i, v) => setImages(prev => prev.map((it, idx) => idx===i ? v : it));
  const addImage = () => setImages(prev => [...prev, '']);
  const removeImage = (i) => setImages(prev => prev.filter((_,idx)=>idx!==i));

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      title, description, price: price ? Number(price) : null,
      area: area ? Number(area) : null,
      bedrooms: bedrooms ? Number(bedrooms) : null,
      bathrooms: bathrooms ? Number(bathrooms) : null,
      images: images.filter(u => u && u.trim() !== '')
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Title*</label>
        <input required value={title} onChange={e=>setTitle(e.target.value)} className="form-control" />
      </div>
      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea value={description} onChange={e=>setDescription(e.target.value)} className="form-control" rows={4} />
      </div>
      <div className="row">
        <div className="col-md-4 mb-3">
          <label className="form-label">Price (USD)</label>
          <input type="number" value={price} onChange={e=>setPrice(e.target.value)} className="form-control" />
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label">Area (sq ft)</label>
          <input type="number" value={area} onChange={e=>setArea(e.target.value)} className="form-control" />
        </div>
        <div className="col-md-2 mb-3">
          <label className="form-label">Beds</label>
          <input type="number" value={bedrooms} onChange={e=>setBedrooms(e.target.value)} className="form-control" />
        </div>
        <div className="col-md-2 mb-3">
          <label className="form-label">Baths</label>
          <input type="number" value={bathrooms} onChange={e=>setBathrooms(e.target.value)} className="form-control" />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Image URLs</label>
        {images.map((img, idx) => (
          <div key={idx} className="d-flex mb-2">
            <input className="form-control me-2" placeholder="https://..." value={img} onChange={e=>setImageAt(idx, e.target.value)} />
            <button type="button" className="btn btn-outline-danger" onClick={()=>removeImage(idx)} disabled={images.length===1}>Remove</button>
          </div>
        ))}
        <button type="button" className="btn btn-outline-primary" onClick={addImage}>Add Image</button>
      </div>

      <div className="text-center">
        <button className="btn btn-primary" type="submit">Submit Rental Post</button>
      </div>
    </form>
  );
};

export default RentPropertyForm;
