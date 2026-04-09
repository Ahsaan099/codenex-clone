import React from 'react'
import Hello from './Hello';
import { Route, Routes, Navigate } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Footer from './Footer';
import Contact from './Contact';
import Work from './Work';

function App() {
  return (
    <>
      <Hello/>
      <Routes>
        {/* 1. Website khulte hi automatically /Home par bhej dega */}
        <Route path="/" element={<Navigate to="/Home" />} />

        {/* 2. Yeh aapka purana route hai jo click karne par kaam karega */}
        <Route path="/Home" element={<Home/>}/>
        
        <Route path="/About" element={<About/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Work" element={<Work/>}/>
      </Routes>  
      <Footer/>
    </>
  );
}
export default App;
