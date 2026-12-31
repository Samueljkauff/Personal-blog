import { Route, Routes } from 'react-router'
import './App.css'
import { NavBar } from './components/NavBar'
import { Layout } from './layouts/Layout'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Admin } from './pages/Admin'
import { Post } from './pages/Post'
import { useEffect, useState } from 'react'
import { getCsrfToken } from './axios/authService'

function App() {

  const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        getCsrfToken()
            .catch((error) => {
                console.error("Failed to initialize CSRF token:", error);
            });
    }, []);

  return (
    <Routes>
      <Route element={<Layout nav={<NavBar/>} />}>
          <Route path='/about' element={<About/>} />
          <Route path='/' element={<Home isAdmin={isAdmin} />} />
          <Route path='/admin' element={<Admin setIsAdmin={setIsAdmin} />} />
          <Route path="/posts/:id" element={<Post />} />
      </Route>
    </Routes>

  )
}

export default App
