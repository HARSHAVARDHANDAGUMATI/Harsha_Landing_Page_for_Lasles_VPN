import { HiOutlineLocationMarker, HiOutlineServer, HiOutlineUser } from 'react-icons/hi'
import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Button from '../ui/Button'
import heroImage from '../../assets/Images/Hero.png'

const stats = [
  { icon: HiOutlineUser, value: '90+', label: 'Users' },
  { icon: HiOutlineLocationMarker, value: '30+', label: 'Locations' },
  { icon: HiOutlineServer, value: '50+', label: 'Servers' },
]

function AnimatedCounter({ value }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''), 10)
  const suffix = value.replace(/[0-9]/g, '')
  
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: 2000, bounce: 0 })
  const displayValue = useTransform(springValue, (latest) => Math.floor(latest) + suffix)
  
  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue)
    }
  }, [isInView, motionValue, numericValue])
  
  return <motion.span ref={ref}>{displayValue}</motion.span>
}

function HeroIllustration() {
  return (
    <div className="mx-auto w-full max-w-[612px]">
      <motion.img
        src={heroImage}
        alt="Person working on a laptop with floating app cards"
        className="h-auto w-full object-contain"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      />
    </div>
  )
}

function Hero() {
  return (
    <section id="hero" className="section-shell pb-14 pt-[150px] lg:pb-[95px] lg:pt-[180px]">
      <div className="grid items-center gap-10 lg:grid-cols-[555px_611px] lg:justify-between">
        <div className="max-w-[555px]">
          <h1 className="text-[38px] font-medium leading-[1.33] text-[#0b132a] sm:text-[44px] lg:text-[50px] lg:leading-[70px] overflow-hidden flex flex-wrap gap-x-2">
            {'Want anything to be easy with LaslesVPN.'.split(' ').map((word, i) => (
              <motion.span
                key={i}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={word === 'LaslesVPN.' ? 'font-bold' : ''}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="mt-5 max-w-[555px] text-[16px] leading-[30px] text-[#4f5665]"
          >
            Provide a network for all your needs with ease and fun using <span className="font-medium">LaslesVPN</span> discover interesting features from us.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          >
            <Button size="lg" className="mt-[50px] rounded-[10px]">
              Get Started
            </Button>
          </motion.div>
        </div>

        <HeroIllustration />
      </div>

      <div 
        data-aos="fade-up"
        className="mt-14 rounded-[10px] bg-white px-6 py-8 shadow-[0_30px_80px_rgba(13,16,37,0.06)] sm:px-10 lg:mt-[102px] lg:px-[90px] lg:py-[37px]"
      >
        <div className="grid gap-8 md:grid-cols-3 md:gap-0">
          {stats.map(({ icon: Icon, value, label }, index) => (
            <div
              key={label}
              className={`flex items-center gap-6 md:justify-center ${
                index < stats.length - 1 ? 'md:border-r md:border-[#eeeff2]' : ''
              }`}
            >
              <div className="flex h-[55px] w-[55px] items-center justify-center rounded-full bg-[#ffecec] text-[26px] text-[#f53838]">
                <Icon />
              </div>
              <div>
                <p className="text-[25px] font-bold leading-[30px] text-[#0b132a]">
                  <AnimatedCounter value={value} />
                </p>
                <p className="mt-[5px] text-[20px] leading-[30px] text-[#4f5665]">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
