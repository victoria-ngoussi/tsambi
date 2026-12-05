import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { PlayerProvider } from './context/PlayerContext'
import Background from './components/layout/Background'
import Loader from './components/layout/Loader'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import GlobalPlayer from './components/layout/GlobalPlayer'
import Home from './pages/Home'
import Artists from './pages/Artists'
import ArtistProfile from './pages/ArtistProfile'
import Marketplace from './pages/Marketplace'
import BeatPage from './pages/BeatPage'
import Charts from './pages/Charts'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'

export default function App() {
  // Le loader ne s'affiche qu'une fois par session
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('tsambi:loaded'))
  const done = useCallback(() => { sessionStorage.setItem('tsambi:loaded', '1'); setLoading(false) }, [])
  const { pathname } = useLocation()

  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <PlayerProvider>
      {loading && <Loader onDone={done} />}
      <Background />
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artists" element={<Artists />} />
          <Route path="/artist/:id" element={<ArtistProfile />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/beat/:id" element={<BeatPage />} />
          <Route path="/charts" element={<Charts />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <GlobalPlayer />
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#12131f', color: '#eaeaea', border: '1px solid rgba(0,194,255,0.2)', fontFamily: 'DM Sans, sans-serif' },
          iconTheme: { primary: '#00c2ff', secondary: '#0a0a0f' },
        }}
      />
    </PlayerProvider>
  )
}
