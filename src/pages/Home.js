import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const features = [
    { icon: '🗺️', title: 'Safety Map', desc: 'See color-coded safe and unsafe areas near you', path: '/map', color: '#7c3aed' },
    { icon: '⭐', title: 'Add Review', desc: 'Rate your area and help others stay safe', path: '/review', color: '#f72b8b' },
    { icon: '🤖', title: 'AI Safety Assistant', desc: 'Ask anything about area safety at night', path: '/chat', color: '#ffd040' },
    { icon: '🆘', title: 'SOS Emergency', desc: 'One tap emergency alert with live location', path: '/sos', color: '#ff3b3b' },
  ];

  const stats = [
    { num: '🟢', label: 'Safe zones near you', value: '12' },
    { num: '🟡', label: 'Moderate areas', value: '5' },
    { num: '🔴', label: 'Unsafe zones', value: '3' },
  ];

  return (
    <div className="page">
      <div style={{ textAlign: 'center', padding: '30px 0 24px' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>🚶‍♀️</div>
        <h1 style={{ fontSize: '28px', color: '#f72b8b', marginBottom: '6px' }}>SafeWalk</h1>
        <h2 style={{ fontSize: '18px', color: 'white', fontWeight: 'normal', marginBottom: '8px' }}>
          Your Safe Night Companion
        </h2>
        <p style={{ color: '#b09ad0', fontSize: '13px' }}>
          AI-powered community safety platform for women travelling at night
        </p>
      </div>

      <div style={{
        background: '#1a102e', border: '1px solid #f72b8b33',
        borderRadius: '12px', padding: '14px 16px', marginBottom: '16px',
        display: 'flex', alignItems: 'center', gap: '12px'
      }}>
        <span style={{ fontSize: '24px' }}>📍</span>
        <div>
          <div style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>Mumbai, Maharashtra</div>
          <div style={{ color: '#b09ad0', fontSize: '12px' }}>Community safety data active</div>
        </div>
        <span style={{ marginLeft: 'auto', color: '#00c27a', fontSize: '12px', fontWeight: 'bold' }}>● LIVE</span>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {stats.map(s => (
          <div key={s.label} style={{
            flex: 1, background: '#1a102e', border: '1px solid #7c3aed33',
            borderRadius: '10px', padding: '12px 8px', textAlign: 'center'
          }}>
            <div style={{ fontSize: '20px' }}>{s.num}</div>
            <div style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>{s.value}</div>
            <div style={{ color: '#b09ad0', fontSize: '10px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <h3 style={{ color: '#b09ad0', fontSize: '13px', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        Features
      </h3>

      {features.map(f => (
        <div key={f.path} className="card" onClick={() => navigate(f.path)}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '16px', borderColor: f.color + '33' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '12px',
            background: f.color + '22', display: 'flex',
            alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0
          }}>
            {f.icon}
          </div>
          <div>
            <div style={{ fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>{f.title}</div>
            <div style={{ color: '#b09ad0', fontSize: '13px' }}>{f.desc}</div>
          </div>
          <span style={{ marginLeft: 'auto', color: '#b09ad0' }}>›</span>
        </div>
      ))}

      <div className="card" style={{ textAlign: 'center', marginTop: '8px' }}>
        <div style={{ color: '#b09ad0', fontSize: '12px' }}>Built for Recursion 7.0 · RGIT Mumbai</div>
      </div>
    </div>
  );
}

export default Home;