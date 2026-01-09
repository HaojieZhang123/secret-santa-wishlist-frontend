import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import axios from 'axios';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import DefaultLayout from './layout/DefaultLayout';
import Homepage from './pages/Homepage';

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<DefaultLayout />}>
            <Route index element={<Homepage />} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
