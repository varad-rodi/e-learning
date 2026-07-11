import { useState } from 'react'
import './index.css'

import { Routes, Route } from "react-router-dom";
import Navbar from './component/navbar'
import Footer from './component/footer'


import Home from './pages/home'
import About from './pages/about'
import Contact from './pages/contact'
import Cources from './pages/cources'
import NotFound from './pages/notfound'

function App() {
 const [theme,setTheme]=useState(true)
  return (
    <>
   
      <Navbar theme={theme} setTheme={setTheme}/>
       <Routes>
        <Route path="/" element={<Home theme={theme} setTheme={setTheme} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cources" element={<Cources />} />
     <Route path="*" element={<NotFound />} />
      </Routes>
      <hr />
      <Footer theme={theme} setTheme={setTheme} />
     
     
    </>
  )
}

export default App
