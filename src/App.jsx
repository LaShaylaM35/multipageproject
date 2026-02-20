import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { ContactPage } from "./pages/ContactPage";



function App() {
  return (
    <>
      <Home />
      <main className="container mt-3">
        <h1 className="title">MultipageProject</h1>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contactpage" element={<ContactPage />} />
          </Routes>
        </BrowserRouter>
      </main>
    </>
  );
}

export default App;
