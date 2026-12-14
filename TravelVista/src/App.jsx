import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Destinations from './pages/Destinations'
import DestinationDetails from './pages/DestinationDetails'
import Packages from './pages/Packages'
import Favorites from './pages/Favorites'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { FavoritesProvider } from './context/FavoritesContext'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return <FavoritesProvider><ScrollToTop/><Navbar/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/destinations" element={<Destinations/>}/>
    <Route path="/destinations/:id" element={<DestinationDetails/>}/>
    <Route path="/packages" element={<Packages/>}/>
    <Route path="/favorites" element={<Favorites />} />
    <Route path="/about" element={<About/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="*" element={<NotFound/>}/>
    <Route
  path="/destinations/:id"
  element={<DestinationDetails />}
/>
  </Routes><Footer/></FavoritesProvider>
}