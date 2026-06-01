import { HiCheck } from 'react-icons/hi'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Button from './Button'

function PricingCard({ plan, isSelected, onSelect }) {
  const { name, price, features, image } = plan

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg'])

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
    <motion.article
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative mx-auto flex min-h-[760px] w-full max-w-[330px] flex-col overflow-hidden rounded-[10px] border px-[44px] pb-[50px] pt-[80px] text-center transition-all duration-300 hover:border-[#f53838] hover:shadow-[0_22px_65px_rgba(245,56,56,0.16)] bg-white ${
        isSelected
          ? 'border-[2px] border-[#f53838] shadow-[0_22px_65px_rgba(245,56,56,0.16)]'
          : 'border-[2px] border-[#eeeff2]'
      }`}
      onClick={() => onSelect(plan.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(plan.id)
        }
      }}
      aria-pressed={isSelected}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [x, y],
            ([latestX, latestY]) => `radial-gradient(600px circle at ${(latestX + 0.5) * 100}% ${(latestY + 0.5) * 100}%, rgba(245, 56, 56, 0.06), transparent 40%)`
          ),
        }}
      />
      <div className="relative z-10 flex flex-col flex-1">
        <img
          src={image}
          alt={`${name} illustration`}
          className="mx-auto h-[166px] w-[145px] object-contain"
        />

      <h3 className="mt-[30px] text-[18px] font-medium leading-[30px] text-[#0b132a]">{name}</h3>

      <ul className="mt-[30px] flex flex-1 flex-col gap-[10px] text-left text-[14px] leading-[30px] text-[#4f5665]">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-[20px]">
            <HiCheck className="mt-[6px] shrink-0 text-[18px] text-[#2fab73]" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

        <div className="mt-[50px]">
          <p className="text-[25px] font-medium leading-[30px] text-[#0b132a]">
            {price}
            {price !== 'Free' && <span className="font-normal text-[#4f5665]"> / mo</span>}
          </p>
          <Button
            variant={isSelected ? 'primary' : 'outline'}
            className="mt-5 h-[45px] w-full max-w-[178px]"
            onClick={() => onSelect(plan.id)}
          >
            Select
          </Button>
        </div>
      </div>
    </motion.article>
  )
}

export default PricingCard
