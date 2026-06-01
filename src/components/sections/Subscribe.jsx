import Button from '../ui/Button'

function Subscribe() {
  return (
    <section className="section-shell relative z-10 -mt-[35px] pb-0 lg:-mt-[53px]">
      <div className="rounded-[10px] bg-white px-6 py-10 shadow-[0_35px_80px_rgba(13,16,37,0.09)] sm:px-10 lg:min-h-[233px] lg:px-[70px] lg:py-[58px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[410px]">
            <h2 className="text-[28px] font-medium leading-[1.6] text-[#0b132a] sm:text-[35px] sm:leading-[45px]">
              Subscribe Now for Get Special Features!
            </h2>
            <p className="mt-5 text-[16px] leading-[30px] text-[#4f5665]">
              Let&apos;s subscribe with us and find the fun.
            </p>
          </div>

          <Button size="lg" className="rounded-[10px] self-start lg:self-auto">
            Subscribe Now
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Subscribe
