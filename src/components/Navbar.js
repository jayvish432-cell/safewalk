import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const links = [
    { path: '/', label: '🏠', name: 'Home' },
    { path: '/map', label: '🗺️', name: 'Map' },
    { path: '/review', label: '⭐', name: 'Review' },
    { path: '/chat', label: '🤖', name: 'AI Chat' },
    { path: '/sos', label: '🆘', name: 'SOS' },
  ];

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: '#1a102e', borderTop: '1px solid #7c3aed33',
      display: 'flex', justifyContent: 'space-around',
      padding: '10px 0', zIndex: 1000
    }}>
      {links.map(link => (
        <Link key={link.path} to={link.path} style={{
          textDecoration: 'none', display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: '4px'
        }}>
          <span style={{ fontSize: '20px' }}>{link.label}</span>
          <span style={{
            fontSize: '10px',
            color: location.pathname === link.path ? '#f72b8b' : '#b09ad0',
            fontWeight: location.pathname === link.path ? 'bold' : 'normal'
          }}>{link.name}</span>
        </Link>
      ))}
    </nav>
  );
}

export default Navbar;