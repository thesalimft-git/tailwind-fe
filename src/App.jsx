
import './App.css'
import Layout from './Layout'
import CartPage from './pages/CartPage'
import CategoriesPage from './pages/CategoriesPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import LoginForm from './partials/LoginForm'
import MobileMenu from './partials/MobileMenu'

import { BrowserRouter, Routes, Route } from 'react-router'

function App() {

  return (
    <BrowserRouter>
      <Layout>
        <Routes>

          <Route path='/' element={<HomePage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/register' element={<RegisterPage />} />
          <Route path='/cart' element={<CartPage />} />
          <Route path='/categories' element={<CategoriesPage />} />

        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
