import { useState, useEffect } from 'react'
import './App.css'
import { ContactForm } from './pages/ContactForm'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Menu } from './components/Menu'
import { Home } from './pages/Home'




function App() {


  return (
    <>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/contact' element={<ContactForm />} />
          <Route path='/menu' element={<Menu />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App