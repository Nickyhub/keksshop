import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import WhyUs from './pages/WhyUs'
import Products from './pages/Products'
import Customize from './pages/Customize'
import Basket from './pages/Basket'
import Checkout from './pages/Checkout'
import Account from './pages/Account'
import Feedback from './pages/Feedback'
import Contact from './pages/Contact'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import RequireAuth from './components/RequireAuth'
import RequireAdmin from './components/RequireAdmin'

function App() {
  return (
    <BrowserRouter>
      <div className="site-chrome">
        <Header />
        <NavBar />
      </div>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/why-us" element={<WhyUs />} />
          <Route path="/products" element={<Products />} />
          <Route path="/customize" element={<Customize />} />
          <Route path="/basket" element={<Basket />} />
          <Route
            path="/checkout"
            element={
              <RequireAuth>
                <Checkout />
              </RequireAuth>
            }
          />
          <Route path="/account" element={<Account />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <RequireAdmin>
                <AdminDashboard />
              </RequireAdmin>
            }
          />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  )
}

export default App
