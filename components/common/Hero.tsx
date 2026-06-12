import { HeroDetails } from '@/app/types/hero'

type HeroProps = {
    data: HeroDetails
}
const Hero = ({data}: HeroProps) => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-[#3eb249] to-[#293070] text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">{data?.heading}</h1>
            <p className="text-lg opacity-90">{data?.paragraph}</p>
          </div>
    </section>
  )
}

export default Hero
