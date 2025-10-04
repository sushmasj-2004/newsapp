import React from 'react';
import NavBar from './components/NavBar';
import News from './components/News';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route exact path="/" element={<News key="general" category="general" />} />
        <Route exact path="/technology" element={<News key="technology" category="technology" />} />
        <Route exact path="/business" element={<News key="business" category="business" />} />
        <Route exact path="/entertainment" element={<News key="entertainment" category="entertainment" />} />
      </Routes>
    </Router>
  );
}
