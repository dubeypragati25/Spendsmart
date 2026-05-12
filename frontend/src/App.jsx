import { useState } from 'react'
import { Router, Routes, Route, Navigate, BrowserRouter } from 'react-router-dom'
import './App.css'
import Login from './pages/auth/login'
import  Signup  from './pages/auth/signup'
import UserProvider from './context/userContext'
import Home from './pages/Dashboard/home'
import Income from './pages/Dashboard/Income'
import { Toaster } from 'react-hot-toast'
import Expense from './pages/Dashboard/Expense'

function App() {

  return (
    <UserProvider>
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/dashboard" element={<Home/>}/>
          <Route path="/income" element={<Income/>}/>
          <Route path="/expense" element={<Expense/>}/>
        </Routes>
      </BrowserRouter>
    </div>
    <Toaster
      toastOptions = {{
        style : {
          fontSize:'13px'
        },
      }}
      />
    </UserProvider>
  )
}

export default App
