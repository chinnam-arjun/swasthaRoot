import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import SymptomDetail from './pages/SymptomDetail';
const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          {/* Add more routes here for Login, Signup, etc. */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/:id" element={<SymptomDetail />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App