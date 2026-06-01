import { useState, useEffect } from 'react'
import { HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi'
import Button from '../ui/Button'
import navbarLogo from '../../assets/Images/Navbar logo.png'

const navLinks = ['About', 'Features', 'Pricing', 'Testimonials', 'Help']

function BrandMark() {
  return (
    <div className="flex h-[44px] w-[160px] items-center">
      <img
        src={navbarLogo}
        alt=""
        aria-hidden="true"
        className="h-[44px] w-[42px] object-contain"
      />
      <span className="ml-[10px] text-[20px] font-medium leading-6 text-[#0b132a]">
        Lasles<span className="font-bold">VPN</span>
      </span>
    </div>
  )
}

function Navbar({ onSignIn, onSignUp }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/70 backdrop-blur-md shadow-sm py-4' 
          : 'bg-transparent py-8 lg:py-[50px]'
      }`}
    >
      <nav className="section-shell flex items-center justify-between gap-6">
        <a href="#hero" aria-label="LaslesVPN home">
          <BrandMark />
        </a>

        <div className="hidden items-center gap-[40px] lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-[16px] font-normal leading-[19px] text-[#4f5665] transition-colors duration-200 hover:text-[#f53838]"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-[30px] lg:flex">
          <button onClick={onSignIn} className="text-[16px] font-medium leading-[19px] text-[#0b132a] transition-colors hover:text-[#f53838]">
            Sign In
          </button>
          <Button
            variant="outline"
            size="sm"
            className="min-w-[150px] border-[#f53855] text-[#f53855]"
            onClick={onSignUp}
          >
            Sign Up
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dddddd] text-[#0b132a] lg:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <HiOutlineX className="text-2xl" /> : <HiOutlineMenuAlt3 className="text-2xl" />}
        </button>
      </nav>

      {isOpen && (
        <div className="mt-4 rounded-[20px] border border-[#f1f1f1] bg-white p-5 shadow-soft lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="text-base text-[#4f5665] transition-colors hover:text-[#f53838]"
              >
                {link}
              </a>
            ))}
            <button onClick={() => { setIsOpen(false); onSignIn(); }} className="pt-2 text-left text-base font-medium text-[#0b132a]">
              Sign In
            </button>
            <Button onClick={() => { setIsOpen(false); onSignUp(); }} variant="outline" size="sm" className="w-full border-[#f53855] text-[#f53855]">
              Sign Up
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
