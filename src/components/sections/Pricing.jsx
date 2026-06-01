import { useState } from 'react'
import { motion } from 'framer-motion'
import PricingCard from '../ui/PricingCard'
import { pricingPlans } from '../../data/pricingData'

function Pricing() {
  const [selectedPlanId, setSelectedPlanId] = useState('premium')

  return (
    <section
      id="pricing"
      className="bg-[linear-gradient(180deg,#f8f8f8_-45.04%,rgba(248,248,248,0)_88.56%)] py-16 lg:py-[80px]"
    >
      <div className="section-shell">
        <div data-aos="fade-up" className="mx-auto max-w-[555px] text-center">
          <h2 className="section-title">Choose Your Plan</h2>
          <p className="section-copy mt-5">
            Let&apos;s choose the package that is best for you and explore it happily and cheerfully.
          </p>
        </div>

        <div className="mt-[60px] grid gap-[30px] lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <div key={plan.id} data-aos="fade-up" data-aos-delay={index * 150}>
                <PricingCard
                plan={plan}
                isSelected={selectedPlanId === plan.id}
                onSelect={setSelectedPlanId}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
