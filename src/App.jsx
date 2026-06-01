import { useState, useEffect } from 'react'
import { motion, useScroll, AnimatePresence } from 'framer-motion'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Features from './components/sections/Features'
import Pricing from './components/sections/Pricing'
import Network from './components/sections/Network'
import Testimonials from './components/sections/Testimonials'
import Subscribe from './components/sections/Subscribe'
import AuthModal from './components/ui/AuthModal'

function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', updateMousePosition)
    return () => window.removeEventListener('mousemove', updateMousePosition)
  }, [])

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-4 w-4 rounded-full bg-[#f53838] mix-blend-difference"
        animate={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.15 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-64 w-64 rounded-full bg-white/10 blur-3xl"
        animate={{ x: mousePosition.x - 128, y: mousePosition.y - 128 }}
        transition={{ type: 'tween', ease: 'linear', duration: 0 }}
      />
    </>
  )
}

function App() {
  const [authModal, setAuthModal] = useState({ isOpen: false, type: 'signin' })

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out',
    })
  }, [])

  const openSignIn = () => setAuthModal({ isOpen: true, type: 'signin' })
  const openSignUp = () => setAuthModal({ isOpen: true, type: 'signup' })
  const closeModal = () => setAuthModal(prev => ({ ...prev, isOpen: false }))

  const { scrollYProgress } = useScroll()

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#4f5665] relative aurora-bg overflow-hidden">
      <CustomCursor />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#f53838] origin-left z-[9997]"
        style={{ scaleX: scrollYProgress }}
      />
      
      <div className="mx-auto max-w-[1440px] overflow-hidden bg-white/80 backdrop-blur-sm relative z-10">
        <Navbar onSignIn={openSignIn} onSignUp={openSignUp} />
        <AnimatePresence mode="wait">
          <motion.main
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
          >
            <Hero />
            <Features />
            <Pricing />
            <Network />
            <Testimonials />
            <Subscribe />
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
      <AuthModal 
        isOpen={authModal.isOpen} 
        initialType={authModal.type} 
        onClose={closeModal} 
      />
    </div>
  )
}

export default App
