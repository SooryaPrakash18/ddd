import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import CricketTeamCRUD from './components/CricketTeamCRUD';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<CricketTeamCRUD />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;