import { HiCheckCircle } from 'react-icons/hi'
import { motion } from 'framer-motion'
import featuresImage from '../../assets/Images/we provide many features we can use.png.png'

const features = [
  'Powerfull online protection.',
  'Internet without borders.',
  'Supercharged VPN',
  'No specific time limits.',
]

function Features() {
  return (
    <section id="features" className="section-shell py-14 lg:py-[96px]">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[170px]">
        <div data-aos="fade-right" data-aos-delay="100">
          <img
            src={featuresImage}
            alt="Person showing features on a tablet"
            className="mx-auto h-auto w-full max-w-[508px] object-contain"
          />
        </div>

        <div
          data-aos="fade-left"
          data-aos-delay="200"
          className="max-w-[428px]"
        >
          <h2 className="section-title">
            We Provide Many Features You Can Use
          </h2>
          <p className="section-copy mt-5">
            You can explore the features that we provide with fun and have their own functions each feature.
          </p>
          
          <ul className="mt-5 flex flex-col gap-[15px]">
            {features.map((feature, index) => (
              <li 
                key={index} 
                className="flex items-center gap-[10px] text-[14px] leading-[30px] text-[#4f5665]"
              >
                <HiCheckCircle className="shrink-0 text-[24px] text-[#2fab73]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Features
