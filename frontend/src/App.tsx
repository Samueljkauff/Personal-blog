import { Route, Routes } from 'react-router'
import './App.css'
import { NavBar } from './components/NavBar'
import { Layout } from './layouts/Layout'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Admin } from './pages/Admin'

function App() {

  return (
    <Routes>
      <Route element={<Layout nav={<NavBar/>} />}>
          <Route path='/about' element={<About/>} />
          <Route path='/' element={<Home/>} />
          <Route path='/admin' element={<Admin />} />
      </Route>
    </Routes>

  )
}

export default App
