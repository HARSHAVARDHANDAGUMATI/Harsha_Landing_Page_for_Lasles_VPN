import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import mapImage from '../../assets/Images/map.png'
import amazonLogo from '../../assets/Images/amazon.png'
import discordLogo from '../../assets/Images/discord.png'
import netflixLogo from '../../assets/Images/netflix.png'
import redditLogo from '../../assets/Images/reddit.png'
import spotifyLogo from '../../assets/Images/spotify.png'

const brands = [
  { name: 'Netflix', src: netflixLogo },
  { name: 'Reddit', src: redditLogo },
  { name: 'Amazon', src: amazonLogo },
  { name: 'Discord', src: discordLogo },
  { name: 'Spotify', src: spotifyLogo },
]

const liveNodes = [
  { top: '30%', left: '20%' },
  { top: '50%', left: '45%' },
  { top: '70%', left: '30%' },
  { top: '40%', left: '75%' },
  { top: '65%', left: '85%' },
  { top: '20%', left: '60%' },
]

function WorldMap() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 })
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['5deg', '-5deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-5deg', '5deg'])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div data-aos="zoom-in" data-aos-duration="1000" className="mx-auto mt-12 w-full max-w-[1060px]">
      <motion.div 
        className="relative w-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1200, rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        <img
          src={mapImage}
          alt="Global network map"
          className="h-auto w-full object-contain"
          style={{ transform: 'translateZ(20px)' }}
        />
        {liveNodes.map((node, i) => (
          <motion.div
            key={i}
            className="absolute h-3 w-3 rounded-full bg-[#f53838] shadow-[0_0_15px_#f53838]"
            style={{ top: node.top, left: node.left, transform: 'translateZ(30px)' }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </motion.div>
    </div>
  )
}

function Network() {
  return (
    <section id="about" className="section-shell py-16 lg:py-[70px]">
      <div
        data-aos="fade-up"
        className="mx-auto max-w-[560px] text-center"
      >
        <h2 className="section-title mx-auto max-w-[380px]">Huge Global Network of Fast VPN</h2>
        <p className="section-copy mt-5">
          See <span className="font-medium">LaslesVPN</span> everywhere to make it easier for you when you move locations.
        </p>
      </div>

      <WorldMap />

      <div className="mt-12 overflow-hidden w-full relative flex items-center py-5 before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-[100px] before:bg-gradient-to-r before:from-white/80 before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-[100px] after:bg-gradient-to-l after:from-white/80 after:to-transparent">
        <div className="flex w-max animate-scroll-x gap-16 items-center">
          {[...brands, ...brands, ...brands, ...brands].map((brand, i) => (
            <img
              key={`${brand.name}-${i}`}
              src={brand.src}
              alt={brand.name}
              className="mx-auto h-auto w-[150px] object-contain shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Network
