import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route, Routes, UNSAFE_hydrationRouteProperties } from 'react-router-dom'
import NotFound from './pages/NotFound'
import HomePage from './pages/HomePage'

function App() {

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-stone-900 selection:bg-orange-100 selection:text-orange-950">

      <Navbar />

      <div className='flex-1'>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </div>

      <Footer />

    </div>  
  )
}


export default App




