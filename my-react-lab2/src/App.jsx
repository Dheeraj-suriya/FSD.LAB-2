import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import About from './components/About.jsx';
import Home from './components/Home.jsx';
import Navbar from './components/Navbar.jsx';

export default function App() {
  return (
    <Router> 
      <div> {/* The Navbar stays visible on all pages */} 
    <Navbar /> {/* 4. Define the Routes */}
    <Routes> {/* When the path is "/", render the Home component */} 
      <Route path="/" element={<Home />} />
       {/* When the path is "/about", render the About component */} 
       <Route path="/about" element={<About />} /> 
       </Routes> 
       </div> 
       </Router>
  );
}

