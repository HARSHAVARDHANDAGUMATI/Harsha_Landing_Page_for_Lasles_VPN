import clsx from 'clsx'
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-primary text-white border-primary shadow-button hover:-translate-y-0.5 hover:shadow-[0_22px_45px_rgba(245,56,56,0.42)]',
  outline:
    'border-primary bg-white text-primary hover:bg-primary hover:text-white',
  ghost:
    'border-transparent bg-transparent text-[#0b132a] hover:text-primary',
}

const sizes = {
  sm: 'h-11 min-w-[120px] px-6 text-sm',
  md: 'h-[45px] min-w-[150px] px-8 text-base',
  lg: 'h-[60px] min-w-[250px] px-10 text-base',
}

function Button({
  as: Component = 'button',
  children,
  className,
  variant = 'primary',
  size = 'md',
  type = 'button',
  ...props
}) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouse = (e) => {
    if (!ref.current) return
    const { clientX, clientY } = e
    const { height, width, left, top } = ref.current.getBoundingClientRect()
    const middleX = clientX - (left + width / 2)
    const middleY = clientY - (top + height / 2)
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 })
  }

  const reset = () => {
    setPosition({ x: 0, y: 0 })
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={clsx('inline-flex', className?.includes('w-full') ? 'w-full' : '')}
    >
      <Component
        className={clsx(
          'inline-flex items-center justify-center rounded-full border font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2',
          variants[variant],
          sizes[size],
          className
        )}
        type={Component === 'button' ? type : undefined}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  )
}

export default Button
