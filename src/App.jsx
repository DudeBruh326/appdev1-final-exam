import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Todos from './pages/Todos'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <nav className="mb-6">
        <Link to="/" className="mr-4">Home</Link>
        <Link to="/login" className="mr-4">Login</Link>
        <Link to="/todos">Todos</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/todos" element={<Todos/>} />
      </Routes>
    </div>
  )
}
