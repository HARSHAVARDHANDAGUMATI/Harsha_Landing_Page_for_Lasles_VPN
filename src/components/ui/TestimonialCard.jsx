import { FaStar } from 'react-icons/fa'

function TestimonialCard({ testimonial }) {
  const { name, location, rating, message, avatar, highlighted } = testimonial

  return (
    <article
      className={`mx-auto flex flex-1 flex-col justify-between w-full max-w-[400px] min-h-[230px] rounded-[10px] border bg-white p-[30px] ${
        highlighted ? 'border-[2px] border-[#f53838]' : 'border-[2px] border-[#dddddd]'
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <img
            src={avatar}
            alt={`${name} profile`}
            className="h-[50px] w-[50px] shrink-0 rounded-full object-cover shadow-sm ring-1 ring-black/5"
            style={{ imageRendering: 'high-quality', transform: 'translateZ(0)' }}
          />
          <div>
            <h3 className="text-[18px] font-medium leading-[30px] text-[#0b132a]">{name}</h3>
            <p className="text-[14px] leading-[30px] text-[#4f5665]">{location}</p>
          </div>
        </div>

        <div className="flex items-center gap-[10px] text-[16px] leading-[30px] text-[#0b132a]">
          <span>{rating}</span>
          <FaStar className="text-[16px] text-[#fea250]" />
        </div>
      </div>

      <p className="mt-5 text-[16px] leading-[30px] text-[#0b132a]">{message}</p>
    </article>
  )
}

export default TestimonialCard
