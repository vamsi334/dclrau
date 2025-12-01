import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'

export default function App() {
  return (
    <div className="app">
      <nav className="nav">
        <Link to="/">Login</Link>
      </nav>
      <main className="main">
        <Routes>
          <Route path="/" element={<Login />} />
        </Routes>
      </main>
    </div>
  )
}
