import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi'
import TestimonialCard from '../ui/TestimonialCard'
import { testimonialData } from '../../data/testimonialData'

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(testimonialData.length)
  const [isTransitioning, setIsTransitioning] = useState(true)
  
  // We duplicate the array to allow for seamless infinite scrolling
  const extendedData = [...testimonialData, ...testimonialData, ...testimonialData]

  const handlePrevious = () => {
    setIsTransitioning(true)
    setActiveIndex((current) => current - 1)
  }

  const handleNext = () => {
    setIsTransitioning(true)
    setActiveIndex((current) => current + 1)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext()
    }, 3000)
    return () => clearInterval(interval)
  }, [activeIndex])

  // Handle seamless jump when reaching ends
  useEffect(() => {
    if (activeIndex >= testimonialData.length * 2) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false)
        setActiveIndex(activeIndex - testimonialData.length)
      }, 500)
      return () => clearTimeout(timeout)
    }
    
    if (activeIndex <= testimonialData.length - 1) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false)
        setActiveIndex(activeIndex + testimonialData.length)
      }, 500)
      return () => clearTimeout(timeout)
    }
  }, [activeIndex])

  const handleDotClick = (index) => {
    setIsTransitioning(true)
    // Map the dot index to the middle set of cards for safe scrolling
    setActiveIndex(index + testimonialData.length)
  }

  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-[linear-gradient(180deg,rgba(248,248,248,0)_0%,#f8f8f8_100%)] py-16 lg:pb-[180px] lg:pt-[120px]"
    >
      <div className="section-shell">
        <div data-aos="fade-up" className="mx-auto max-w-[555px] text-center">
          <h2 className="section-title mx-auto max-w-[448px]">Trusted by Thousands of Happy Customer</h2>
          <p className="section-copy mt-5">
            These are the stories of our customers who have joined us with great pleasure when using this crazy feature.
          </p>
        </div>

        <div 
          data-aos="flip-up"
          data-aos-duration="1000"
          style={{ perspective: 1000 }} 
          className="mt-[60px]"
        >
          <div className="flex flex-nowrap items-stretch -mx-3 lg:-mx-[25px]">
            {extendedData.map((testimonial, index) => {
              const actualIndex = index % testimonialData.length
              const currentActive = activeIndex % testimonialData.length
              
              return (
                <div 
                  key={`${testimonial.id}-${index}`} 
                  className={`flex flex-col w-full shrink-0 px-3 lg:w-1/3 lg:px-[25px] ${
                    isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''
                  }`}
                  style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                  <TestimonialCard 
                    testimonial={{
                      ...testimonial,
                      highlighted: actualIndex === currentActive
                    }} 
                  />
                </div>
              )
            })}
          </div>
        <div className="mt-[60px] flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-[15px]">
            {testimonialData.map((_, index) => {
              const currentActive = activeIndex % testimonialData.length
              return (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentActive
                      ? 'h-[15px] w-[45px] bg-[#f53838]'
                      : 'h-[15px] w-[15px] bg-[#dde0e4] hover:bg-[#f53838]/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              )
            })}
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={handlePrevious}
              className="flex h-[60px] w-[60px] items-center justify-center rounded-full border-2 border-[#f53838] bg-white text-2xl text-[#f53838] transition-colors hover:bg-[#f53838] hover:text-white"
              aria-label="Previous testimonial"
            >
              <HiArrowLeft />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-[60px] w-[60px] items-center justify-center rounded-full border-2 border-[#f53838] bg-white text-2xl text-[#f53838] transition-colors hover:bg-[#f53838] hover:text-white shadow-[0_14px_44px_rgba(14,20,34,0.08)]"
              aria-label="Next testimonial"
            >
              <HiArrowRight />
            </button>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
