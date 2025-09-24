import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SellPropertyPage = () => {
  const [estateTypeId, setEstateTypeId] = useState('');
  const [provinceId, setProvinceId] = useState('');
  const [wardId, setWardId] = useState('');
  const [addressId, setAddressId] = useState('');
  const [houseNumberId, setHouseNumberId] = useState('');
  const [area, setArea] = useState('');
  const [selectedAmenityIds, setSelectedAmenityIds] = useState([]);
  const [featureValues, setFeatureValues] = useState({});
  const [imageUrls, setImageUrls] = useState(['']);
  const navigate = useNavigate();

  const [types, setTypes] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [wards, setWards] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [houseNumbers, setHouseNumbers] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [features, setFeatures] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);

  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';
  const api = (path, options = {}) => fetch(`${API_BASE}${path}`, options);

  useEffect(() => {
    const overlay = document.getElementById('overlayer');
    const loader = document.querySelector('.loader');
    if (overlay) overlay.style.display = 'none';
    if (loader) loader.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    const kickAOS = () => {
      if (window.AOS) {
        if (typeof window.AOS.refreshHard === 'function') window.AOS.refreshHard();
        else if (typeof window.AOS.refresh === 'function') window.AOS.refresh();
      }
      requestAnimationFrame(() => {
        document.querySelectorAll('[data-aos]').forEach(el => el.classList.add('aos-animate'));
      });
    };
    kickAOS();
    const t = setTimeout(kickAOS, 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const normalize = (d) => Array.isArray(d) ? d : (d?.items || d?.data || d?.content || d?.results || []);
    const getJsonSafe = (path) => api(path, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} })
      .then(async r => {
        const text = await r.text();
        if (!r.ok) throw new Error(`HTTP ${r.status} — ${text?.slice(0,200)}`);
        try { return JSON.parse(text); } catch (e) {
          console.error(`${path} returned invalid JSON:`, text);
          throw e;
        }
      });

    getJsonSafe('/api/estates/types')
      .then(d=> setTypes(normalize(d)))
      .catch(err=>{ console.error('types failed', err); setTypes([]); });
    getJsonSafe('/api/estates/provinces')
      .then(d=> setProvinces(normalize(d)))
      .catch(err=>{ console.error('provinces failed', err); setProvinces([]); });
    getJsonSafe('/api/estates/amenities')
      .then(d=> setAmenities(normalize(d)))
      .catch(err=>{ console.error('amenities failed', err); setAmenities([]); });
    getJsonSafe('/api/estates/features')
      .then(d=> setFeatures(normalize(d)))
      .catch(err=>{ console.error('features failed', err); setFeatures([]); });
  }, []);

  useEffect(() => {
    if (!provinceId) { setWards([]); setWardId(''); setAddresses([]); setAddressId(''); setHouseNumbers([]); setHouseNumberId(''); return; }
    const token = localStorage.getItem('authToken');
    const normalize = (d) => Array.isArray(d) ? d : (d?.items || d?.data || d?.content || d?.results || []);
    api(`/api/estates/wards?provinceId=${provinceId}`, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} })
      .then(async r => { const t = await r.text(); if (!r.ok) throw new Error(`HTTP ${r.status} — ${t?.slice(0,200)}`); try { return JSON.parse(t);} catch(e){ console.error('wards invalid JSON:', t); throw e; } })
      .then(d=> setWards(normalize(d)))
      .catch(err=>{ console.error('wards failed', err); setWards([]); });
  }, [provinceId]);

  useEffect(() => {
    if (!wardId) { setAddresses([]); setAddressId(''); setHouseNumbers([]); setHouseNumberId(''); return; }
    const token = localStorage.getItem('authToken');
    const normalize = (d) => Array.isArray(d) ? d : (d?.items || d?.data || d?.content || d?.results || []);
    api(`/api/estates/addresses?wardId=${wardId}`, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} })
      .then(async r => { const t = await r.text(); if (!r.ok) throw new Error(`HTTP ${r.status} — ${t?.slice(0,200)}`); try { return JSON.parse(t);} catch(e){ console.error('addresses invalid JSON:', t); throw e; } })
      .then(d=> setAddresses(normalize(d)))
      .catch(err=>{ console.error('addresses failed', err); setAddresses([]); });
  }, [wardId]);

  useEffect(() => {
    if (!addressId) { setHouseNumbers([]); setHouseNumberId(''); return; }
    const token = localStorage.getItem('authToken');
    const normalize = (d) => Array.isArray(d) ? d : (d?.items || d?.data || d?.content || d?.results || []);
    api(`/api/estates/house-numbers?addressId=${addressId}`, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} })
      .then(async r => { const t = await r.text(); if (!r.ok) throw new Error(`HTTP ${r.status} — ${t?.slice(0,200)}`); try { return JSON.parse(t);} catch(e){ console.error('house-numbers invalid JSON:', t); throw e; } })
      .then(d=> setHouseNumbers(normalize(d)))
      .catch(err=>{ console.error('house-numbers failed', err); setHouseNumbers([]); });
  }, [addressId]);

  const toggleAmenity = (id) => {
    setSelectedAmenityIds(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
  };

  const setFeatureValue = (id, value) => {
    setFeatureValues(prev => ({ ...prev, [id]: value }));
  };

  const setImageUrlAt = (idx, value) => {
    setImageUrls(prev => prev.map((u, i) => i === idx ? value : u));
  };
  const addImageUrl = () => setImageUrls(prev => [...prev, '']);
  const removeImageUrl = (idx) => setImageUrls(prev => prev.filter((_, i) => i !== idx));

  const closeModal = () => {
    setShowModal(false);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');

    const token = localStorage.getItem('authToken');
    console.log('Token from localStorage:', token);
    if (!token) {
      console.log('No token found, redirecting to login');
      navigate('/login');
      return;
    }

    if (!estateTypeId || !addressId || !area) {
      setError('Please fill required fields: Type, Address, Area.');
      setShowModal(true);
      return;
    }

    const payload = {
      estateTypeId: Number(estateTypeId),
      provinceId: provinceId ? Number(provinceId) : undefined,
      wardId: wardId ? Number(wardId) : undefined,
      addressId: Number(addressId),
      houseNumberId: houseNumberId ? Number(houseNumberId) : undefined,
      area: Number(area),
      amenityIds: selectedAmenityIds,
      features: Object.entries(featureValues)
        .map(([id, value]) => ({ id: Number(id), value: String(value).trim() }))
        .filter(f => f.value !== '' && !isNaN(Number(f.value)) && Number(f.value) > 0),
      imageUrls: imageUrls.filter(u => (u||'').trim() !== '')
    };

    try {
      setLoading(true);
      console.log('Token being sent:', token);
      console.log('Payload being sent:', payload);
      const res = await api(`/api/estates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      console.log('Response status:', res.status);
      console.log('Response headers:', Object.fromEntries(res.headers.entries()));
      if (!res.ok) {
        const msg = await res.text().catch(()=> '');
        if (res.status === 401) {
          throw new Error('Authentication failed. Please log in again.');
        }
        throw new Error(`HTTP ${res.status}${msg ? ` — ${msg.slice(0,200)}` : ''}`);
      }
      setSuccess('Estate created successfully!');
      setShowModal(true);
      setEstateTypeId(''); setProvinceId(''); setWardId(''); setAddressId(''); setHouseNumberId('');
      setArea(''); setSelectedAmenityIds([]); setFeatureValues({}); setImageUrls(['']);
    } catch (err) {
      setError('Failed to create estate. ' + (err.message || ''));
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section" style={{ paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <h1 className="heading text-primary mb-4" data-aos="fade-up">Sell Your Property</h1>
            <p className="text-black-50 mb-0" data-aos="fade-up" data-aos-delay="100">Fill details and submit your listing</p>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="property-form-wrap" data-aos="fade-up" data-aos-delay="150">
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-section mb-5">
                  <h3 className="form-section-title mb-4">Type & Area</h3>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Estate Type *</label>
                      <select
                        className="form-select form-select-lg"
                        value={estateTypeId}
                        onChange={e=>setEstateTypeId(e.target.value)}
                        required
                        style={{ height: '56px' }}
                      >
                        <option value="">Select Type</option>
                        {types.map(t => (<option key={t.id} value={t.id}>{t.name || t.type || `Type ${t.id}`}</option>))}
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Area (sqm) *</label>
                      <input type="number" min="0.01" step="0.01" className="form-control form-control-lg" value={area} onChange={e=>setArea(e.target.value)} required placeholder="123.45" style={{ height: '56px' }} />
                    </div>
                  </div>
                </div>

                <div className="form-section mb-5">
                  <h3 className="form-section-title mb-4">Location</h3>
                  <div className="row">
                    <div className="col-md-3 mb-3">
                      <label className="form-label">Province</label>
                      <select className="form-select" value={provinceId} onChange={e=>setProvinceId(e.target.value)}>
                        <option value="">Select Province</option>
                        {provinces.map(p => (<option key={p.id} value={p.id}>{p.name}</option>))}
                      </select>
                    </div>
                    <div className="col-md-3 mb-3">
                      <label className="form-label">Ward</label>
                      <select className="form-select" value={wardId} onChange={e=>setWardId(e.target.value)} disabled={!provinceId}>
                        <option value="">Select Ward</option>
                        {wards.map(w => (<option key={w.id} value={w.id}>{w.name}</option>))}
                      </select>
                    </div>
                    <div className="col-md-3 mb-3">
                      <label className="form-label">Address *</label>
                      <select className="form-select" value={addressId} onChange={e=>setAddressId(e.target.value)} disabled={!wardId} required>
                        <option value="">Select Address</option>
                        {addresses.map(a => (<option key={a.id} value={a.id}>{a.name}</option>))}
                      </select>
                    </div>
                    <div className="col-md-3 mb-3">
                      <label className="form-label">House Number</label>
                      <select className="form-select" value={houseNumberId} onChange={e=>setHouseNumberId(e.target.value)} disabled={!addressId}>
                        <option value="">Select House Number</option>
                        {houseNumbers.map(h => (<option key={h.id} value={h.id}>{h.name || h.number || h.label || h.id}</option>))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-section mb-5">
                  <h3 className="form-section-title mb-4">Amenities</h3>
                  <div className="row">
                    {amenities.map(am => (
                      <div key={am.id} className="col-md-3 mb-3">
                        <div className="form-check">
                          <input 
                            className="form-check-input" 
                            type="checkbox" 
                            id={`amenity-${am.id}`} 
                            checked={selectedAmenityIds.includes(am.id)} 
                            onChange={()=>toggleAmenity(am.id)} 
                            style={{ 
                              width: '18px', 
                              height: '18px',
                              borderWidth: '2px',
                              borderColor: '#666'
                            }}
                          />
                          <label 
                            className="form-check-label" 
                            htmlFor={`amenity-${am.id}`}
                            style={{ 
                              fontWeight: '600',
                              color: '#333',
                              marginLeft: '8px'
                            }}
                          >
                            {am.name}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-section mb-5">
                  <h3 className="form-section-title mb-4">Features & Values</h3>
                  <div className="row">
                    {features.map(ft => (
                      <div key={ft.id} className="col-md-4 mb-3">
                        <label 
                          className="form-label"
                          style={{
                            fontWeight: '600',
                            color: '#333',
                            fontSize: '15px'
                          }}
                        >
                          {ft.name}
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          className="form-control"
                          placeholder="0"
                          value={featureValues[ft.id] || ''}
                          onChange={e=>setFeatureValue(ft.id, e.target.value)}
                          style={{
                            borderWidth: '2px',
                            borderColor: '#ddd',
                            fontSize: '15px',
                            fontWeight: '500'
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-section mb-5">
                  <h3 className="form-section-title mb-4">Image URLs</h3>
                  {imageUrls.map((u, idx) => (
                    <div key={idx} className="d-flex align-items-center mb-2">
                      <input className="form-control me-2" placeholder="https://..." value={u} onChange={e=>setImageUrlAt(idx, e.target.value)} />
                      <button type="button" className="btn btn-outline-danger" onClick={()=>removeImageUrl(idx)} disabled={imageUrls.length===1}>Remove</button>
                    </div>
                  ))}
                  <button type="button" className="btn btn-outline-primary" onClick={addImageUrl}>Add another image</button>
                </div>

                <div className="text-center">
                  <button type="submit" className="btn btn-primary btn-lg px-5" disabled={loading}>
                    {loading ? 'Submitting...' : 'Create Estate'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 9999
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
            maxWidth: '500px',
            width: '90%',
            textAlign: 'center',
            animation: 'fadeIn 0.3s ease-out'
          }}>
            <div style={{
              marginBottom: '20px',
              fontSize: '24px'
            }}>
              {success && <span style={{ color: '#28a745' }}>✅</span>}
              {error && <span style={{ color: '#dc3545' }}>❌</span>}
            </div>
            <h4 style={{
              color: success ? '#28a745' : '#dc3545',
              marginBottom: '15px',
              fontWeight: '600'
            }}>
              {success ? 'Success!' : 'Error'}
            </h4>
            <p style={{
              color: '#666',
              marginBottom: '25px',
              lineHeight: '1.5'
            }}>
              {success || error}
            </p>
            <button 
              onClick={closeModal}
              style={{
                backgroundColor: success ? '#28a745' : '#dc3545',
                color: 'white',
                border: 'none',
                padding: '12px 30px',
                borderRadius: '8px',
                fontSize: '16px',
                cursor: 'pointer',
                fontWeight: '500',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default SellPropertyPage;