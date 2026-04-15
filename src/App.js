import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SafetyMap from './pages/SafetyMap';
import AddReview from './pages/AddReview';
import AiChat from './pages/AiChat';
import SOS from './pages/SOS';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<SafetyMap />} />
          <Route path="/review" element={<AddReview />} />
          <Route path="/chat" element={<AiChat />} />
          <Route path="/sos" element={<SOS />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;