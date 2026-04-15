import React, { useState } from 'react';

const areas = [
  'Andheri West', 'Andheri East', 'Bandra West', 'Bandra East',
  'Borivali', 'Churchgate', 'Dadar', 'Dharavi', 'Ghatkopar',
  'Goregaon', 'Jogeshwari', 'Juhu', 'Kandivali', 'Kurla',
  'Lower Parel', 'Malad', 'Mulund', 'Powai', 'Santacruz',
  'Thane', 'Vasai', 'Versova', 'Vile Parle', 'Worli'
];

const factors = [
  { id: 'lighting', label: '💡 Street Lighting', question: 'How is the street lighting?' },
  { id: 'crowd', label: '👥 Crowd Safety', question: 'How safe is the crowd at night?' },
  { id: 'dogs', label: '🐕 Stray Dogs', question: 'How severe is the stray dog problem?' },
  { id: 'crime', label: '🚨 Crime Level', question: 'How safe is it from crime?' },
  { id: 'overall', label: '⭐ Overall Safety', question: 'Overall night safety rating?' },
];

function AddReview() {
  const [area, setArea] = useState('');
  const [name, setName] = useState('');
  const [ratings, setRatings] = useState({ lighting: 0, crowd: 0, dogs: 0, crime: 0, overall: 0 });
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const setRating = (factor, value) => {
    setRatings(prev => ({ ...prev, [factor]: value }));
  };

  const getAvgScore = () => {
    const vals = Object.values(ratings);
    const filled = vals.filter(v => v > 0);
    if (filled.length === 0) return 0;
    return (filled.reduce((a, b) => a + b, 0) / filled.length).toFixed(1);
  };

  const submit = () => {
    if (!area || !name || Object.values(ratings).some(r => r === 0)) return;
    const review = {
      id: Date.now(),
      area, name, ratings, comment,
      avgScore: getAvgScore(),
      timestamp: new Date().toLocaleDateString('en-IN'),
    };
    const existing = JSON.parse(localStorage.getItem('safewalk_reviews') || '[]');
    existing.push(review);
    localStorage.setItem('safewalk_reviews', JSON.stringify(existing));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="page" style={{ textAlign: 'center', paddingTop: '60px' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>✅</div>
        <h1 style={{ color: '#00c27a' }}>Review Submitted!</h1>
        <p>Thank you for helping keep your community safe.</p>
        <div className="card" style={{ textAlign: 'left', marginTop: '24px' }}>
          <div style={{ color: '#b09ad0', fontSize: '12px', marginBottom: '8px' }}>YOUR REVIEW</div>
          <div style={{ color: 'white', fontWeight: 'bold', marginBottom: '4px' }}>{area}</div>
          <div style={{ color: '#b09ad0', fontSize: '13px', marginBottom: '8px' }}>by {name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '24px', fontWeight: 'bold', color: Number(getAvgScore()) >= 3.5 ? '#00c27a' : Number(getAvgScore()) >= 2 ? '#ffd040' : '#ff3b3b' }}>
              {getAvgScore()}/5
            </span>
            <span className={`tag ${Number(getAvgScore()) >= 3.5 ? 'tag-green' : Number(getAvgScore()) >= 2 ? 'tag-yellow' : 'tag-red'}`}>
              {Number(getAvgScore()) >= 3.5 ? 'Safe' : Number(getAvgScore()) >= 2 ? 'Moderate' : 'Unsafe'}
            </span>
          </div>
        </div>
        <button className="btn btn-purple" onClick={() => { setSubmitted(false); setArea(''); setName(''); setRatings({ lighting: 0, crowd: 0, dogs: 0, crime: 0, overall: 0 }); setComment(''); }}>
          Add Another Review
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>⭐ Add Review</h1>
      <p>Rate your area and help women travel safely</p>

      <div className="card">
        <label style={{ color: '#b09ad0', fontSize: '13px' }}>Your Name</label>
        <input className="input" style={{ marginTop: '6px' }} placeholder="Enter your name..."
          value={name} onChange={e => setName(e.target.value)} />

        <label style={{ color: '#b09ad0', fontSize: '13px' }}>Select Area</label>
        <select className="input" style={{ marginTop: '6px' }}
          value={area} onChange={e => setArea(e.target.value)}>
          <option value="">Select area in Mumbai...</option>
          {areas.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>

      {factors.map(factor => (
        <div key={factor.id} className="card">
          <div style={{ color: 'white', fontWeight: 'bold', marginBottom: '8px' }}>{factor.label}</div>
          <div style={{ color: '#b09ad0', fontSize: '13px', marginBottom: '12px' }}>{factor.question}</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {[1, 2, 3, 4, 5].map(star => (
              <button key={star} onClick={() => setRating(factor.id, star)} style={{
                flex: 1, padding: '8px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                background: ratings[factor.id] >= star ? '#f72b8b' : '#0d0a1a',
                color: ratings[factor.id] >= star ? 'white' : '#b09ad0',
                fontWeight: 'bold', fontSize: '13px'
              }}>{star}★</button>
            ))}
          </div>
        </div>
      ))}

      <div className="card">
        <label style={{ color: '#b09ad0', fontSize: '13px' }}>Additional Comments (optional)</label>
        <textarea className="input" style={{ marginTop: '6px', height: '80px', resize: 'none' }}
          placeholder="Describe any specific safety concerns..."
          value={comment} onChange={e => setComment(e.target.value)} />
      </div>

      {getAvgScore() > 0 && (
        <div className="card" style={{ textAlign: 'center', borderColor: '#7c3aed' }}>
          <div style={{ color: '#b09ad0', fontSize: '13px', marginBottom: '4px' }}>Safety Score</div>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: Number(getAvgScore()) >= 3.5 ? '#00c27a' : Number(getAvgScore()) >= 2 ? '#ffd040' : '#ff3b3b' }}>
            {getAvgScore()}/5
          </div>
        </div>
      )}

      <button className="btn" onClick={submit}
        style={{ opacity: (!area || !name || Object.values(ratings).some(r => r === 0)) ? 0.5 : 1 }}>
        Submit Review
      </button>
    </div>
  );
}

export default AddReview;