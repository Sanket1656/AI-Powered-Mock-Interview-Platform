import React from 'react'
import Register from './Components/Register'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import Login from './Components/Login'
import Dashboard from './Components/Dashboard'
import Student from './Components/Student'

const App = () => {
  return (
    <BrowserRouter>
      <Toaster position='top-right' reverseOrder={false}/>

      <Routes>
        <Route path='/' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/dashboard' element={<Dashboard  />} />
        <Route path='/student' element={<Student />} />
        <Route path='/interviews' element={<Navigate to="/dashboard" />} />
        <Route path='*' element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App