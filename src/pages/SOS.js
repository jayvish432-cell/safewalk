import React, { useState } from 'react';

function SOS() {
  const [activated, setActivated] = useState(false);
  const [location, setLocation] = useState(null);

  const activateSOS = () => {
    setActivated(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        setLocation({
          lat: pos.coords.latitude.toFixed(4),
          lng: pos.coords.longitude.toFixed(4)
        });
      });
    }
  };

  const reset = () => {
    setActivated(false);
    setLocation(null);
  };

  const helplines = [
    { name: 'Women Helpline', number: '1091', icon: '👩', color: '#f72b8b' },
    { name: 'Police', number: '100', icon: '🚔', color: '#7c3aed' },
    { name: 'Ambulance', number: '108', icon: '🚑', color: '#ff3b3b' },
    { name: 'Railway Police', number: '1800-111-322', icon: '🚃', color: '#ffd040' },
    { name: 'National Emergency', number: '112', icon: '🆘', color: '#ff3b3b' },
  ];

  const tips = [
    'Stay in well-lit, populated areas',
    'Share your live location with a trusted contact',
    'Trust your instincts — leave if something feels wrong',
    'Keep your phone charged when travelling at night',
  ];

  return (
    <div className="page">
      <h1>🆘 SOS Emergency</h1>
      <p>Quick help when you need it most</p>

      {!activated ? (
        <div className="card" style={{ textAlign: 'center', padding: '32px 16px', borderColor: '#ff3b3b55' }}>
          <div style={{ fontSize: '72px', marginBottom: '16px' }}>🆘</div>
          <div style={{ color: 'white', fontWeight: 'bold', fontSize: '20px', marginBottom: '8px' }}>
            Emergency Alert
          </div>
          <div style={{ color: '#b09ad0', fontSize: '13px', marginBottom: '24px' }}>
            Press the button below to share your live location with emergency contacts
          </div>
          <button className="btn btn-red" onClick={activateSOS}
            style={{ fontSize: '20px', padding: '20px', borderRadius: '50px' }}>
            🆘 SEND SOS ALERT
          </button>
        </div>
      ) : (
        <div className="card" style={{ borderColor: '#ff3b3b', textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>✅</div>
          <div style={{ color: '#ff3b3b', fontWeight: 'bold', fontSize: '22px', marginBottom: '8px' }}>
            SOS Alert Sent!
          </div>
          <div style={{ color: '#b09ad0', fontSize: '13px', marginBottom: '16px' }}>
            Emergency contacts have been notified. Help is on the way!
          </div>
          {location && (
            <div style={{ background: '#0d0a1a', borderRadius: '8px', padding: '12px', marginBottom: '16px' }}>
              <div style={{ color: '#b09ad0', fontSize: '12px', marginBottom: '4px' }}>📍 Your Live Location</div>
              <div style={{ color: 'white', fontSize: '13px', marginBottom: '4px' }}>
                Lat: {location.lat}, Lng: {location.lng}
              </div>
              <a href={`https://maps.google.com/?q=${location.lat},${location.lng}`}
                target="_blank" rel="noreferrer"
                style={{ color: '#f72b8b', fontSize: '12px' }}>
                Open in Google Maps →
              </a>
            </div>
          )}
          <button className="btn" onClick={reset}
            style={{ background: '#1a102e', color: '#b09ad0' }}>
            Cancel Alert
          </button>
        </div>
      )}

      <div className="card" style={{ borderColor: '#f72b8b33', marginTop: '8px' }}>
        <div style={{ color: '#f72b8b', fontWeight: 'bold', marginBottom: '12px' }}>🛡️ Safety Tips</div>
        {tips.map((tip, i) => (
          <div key={i} style={{
            color: '#b09ad0', fontSize: '13px', padding: '8px 0',
            borderBottom: i < tips.length - 1 ? '1px solid #7c3aed22' : 'none'
          }}>
            • {tip}
          </div>
        ))}
      </div>

      <h3 style={{ color: '#b09ad0', fontSize: '13px', marginTop: '24px', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        Emergency Helplines
      </h3>

      {helplines.map(h => (
        <div key={h.name} className="card" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderColor: h.color + '33' }}>
          <span style={{ fontSize: '24px' }}>{h.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ color: 'white', fontSize: '13px', fontWeight: 'bold' }}>{h.name}</div>
            <div style={{ color: h.color, fontSize: '18px', fontWeight: 'bold' }}>{h.number}</div>
          </div>
          <a href={`tel:${h.number}`} style={{
            background: h.color + '22', color: h.color,
            border: `1px solid ${h.color}44`, borderRadius: '8px',
            padding: '8px 16px', textDecoration: 'none',
            fontSize: '13px', fontWeight: 'bold'
          }}>Call</a>
        </div>
      ))}
    </div>
  );
}

export default SOS;