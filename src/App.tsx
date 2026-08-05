import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Products from './pages/Products'
import Process from './pages/Process'
import Contact from './pages/Contact'
import Feedback from './pages/Feedback'
import Profile from './pages/ProfilePage'
import CustomCookie from './pages/CustomCookie'

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Produkte</Link>
        <Link to="/about">Unser Prozess</Link>
        <Link to="/profile">Profil</Link>
        <Link to="/feedback">Feedback</Link>
        <Link to="/contact">Kontakt</Link>
        <Link to="/customcookie">Dein Keks</Link>

      </nav>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/about" element={<Process/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/feedback" element={<Feedback/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/customcookie" element={<CustomCookie/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
