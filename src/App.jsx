import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import BuilderPage from './pages/BuilderPage';
import ViewerPage from './pages/ViewerPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-primary text-white font-sans selection:bg-accent-purple selection:text-white">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/builder" element={<BuilderPage />} />
          <Route path="/b/:encodedData" element={<ViewerPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
