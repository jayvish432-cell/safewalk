import React, { useState } from 'react';

const areaData = [
  { name: 'Bandra West', score: 4.2, status: 'safe', reviews: 24, tip: 'Well lit, active street life. Safe for night travel.' },
  { name: 'Juhu', score: 4.0, status: 'safe', reviews: 18, tip: 'Beach area, good lighting. Avoid isolated stretches.' },
  { name: 'Powai', score: 4.1, status: 'safe', reviews: 15, tip: 'IT hub, good security. Safe at most hours.' },
  { name: 'Andheri West', score: 3.2, status: 'moderate', reviews: 31, tip: 'Busy area but some isolated lanes. Stay on main roads.' },
  { name: 'Santacruz', score: 3.4, status: 'moderate', reviews: 22, tip: 'Moderate safety. Avoid back lanes after 10pm.' },
  { name: 'Vile Parle', score: 3.1, status: 'moderate', reviews: 19, tip: 'Mixed safety levels. Travel in groups at night.' },
  { name: 'Goregaon', score: 3.0, status: 'moderate', reviews: 27, tip: 'Some unsafe pockets. Stick to lit main roads.' },
  { name: 'Kurla', score: 1.8, status: 'unsafe', reviews: 42, tip: 'High crime reports. Avoid solo travel at night.' },
  { name: 'Dharavi', score: 1.5, status: 'unsafe', reviews: 38, tip: 'Not recommended for solo night travel. Use cab.' },
  { name: 'Ghatkopar East', score: 2.1, status: 'unsafe', reviews: 29, tip: 'Several harassment reports. Travel with company.' },
];

function SafetyMap() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  const reviews = JSON.parse(localStorage.getItem('safewalk_reviews') || '[]');

  const allAreas = [...areaData];
  reviews.forEach(r => {
    const exists = allAreas.find(a => a.name === r.area);
    if (!exists) {
      allAreas.push({
        name: r.area,
        score: Number(r.avgScore),
        status: Number(r.avgScore) >= 3.5 ? 'safe' : Number(r.avgScore) >= 2.5 ? 'moderate' : 'unsafe',
        reviews: 1,
        tip: r.comment || 'Community review submitted.',
      });
    }
  });

  const filtered = allAreas.filter(a => {
    const matchFilter = filter === 'all' || a.status === filter;
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const getColor = (status) => {
    if (status === 'safe') return '#00c27a';
    if (status === 'moderate') return '#ffd040';
    return '#ff3b3b';
  };

  const getEmoji = (status) => {
    if (status === 'safe') return '🟢';
    if (status === 'moderate') return '🟡';
    return '🔴';
  };

  return (
    <div className="page">
      <h1>🗺️ Safety Map</h1>
      <p>Community-rated areas across Mumbai</p>

      <input className="input" placeholder="Search area..."
        value={search} onChange={e => setSearch(e.target.value)} />

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {['all', 'safe', 'moderate', 'unsafe'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? getColor(f === 'all' ? 'safe' : f) : '#1a102e',
            color: filter === f ? '#0d0a1a' : '#b09ad0',
            border: '1px solid #7c3aed33', borderRadius: '20px',
            padding: '6px 12px', cursor: 'pointer',
            fontWeight: 'bold', fontSize: '12px', textTransform: 'capitalize'
          }}>{f === 'all' ? '🗺️ All' : getEmoji(f) + ' ' + f}</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {['safe', 'moderate', 'unsafe'].map(s => (
          <div key={s} style={{
            flex: 1, background: '#1a102e', border: `1px solid ${getColor(s)}33`,
            borderRadius: '10px', padding: '10px', textAlign: 'center'
          }}>
            <div style={{ color: getColor(s), fontWeight: 'bold', fontSize: '18px' }}>
              {allAreas.filter(a => a.status === s).length}
            </div>
            <div style={{ color: '#b09ad0', fontSize: '11px', textTransform: 'capitalize' }}>{s}</div>
          </div>
        ))}
      </div>

      {filtered.map(area => (
        <div key={area.name} className="card"
          onClick={() => setSelected(selected?.name === area.name ? null : area)}
          style={{ cursor: 'pointer', borderColor: getColor(area.status) + '44' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '28px' }}>{getEmoji(area.status)}</span>
            <div style={{ flex: 1 }}>
              <div style={{ color: 'white', fontWeight: 'bold' }}>{area.name}</div>
              <div style={{ color: '#b09ad0', fontSize: '12px' }}>{area.reviews} community reviews</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: getColor(area.status), fontWeight: 'bold', fontSize: '18px' }}>
                {area.score}/5
              </div>
              <span className={`tag ${area.status === 'safe' ? 'tag-green' : area.status === 'moderate' ? 'tag-yellow' : 'tag-red'}`}
                style={{ fontSize: '10px' }}>
                {area.status}
              </span>
            </div>
          </div>

          {selected?.name === area.name && (
            <div style={{
              marginTop: '12px', background: '#0d0a1a',
              borderRadius: '8px', padding: '12px'
            }}>
              <div style={{ color: '#b09ad0', fontSize: '12px', marginBottom: '4px' }}>💡 Safety Tip</div>
              <div style={{ color: 'white', fontSize: '13px', marginBottom: '12px' }}>{area.tip}</div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-purple" style={{ fontSize: '13px', padding: '8px' }}
                  onClick={() => window.location.href = '/review'}>
                  Add Review
                </button>
                <button className="btn" style={{ fontSize: '13px', padding: '8px', background: '#ff3b3b' }}
                  onClick={() => window.location.href = '/sos'}>
                  🆘 SOS
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default SafetyMap;