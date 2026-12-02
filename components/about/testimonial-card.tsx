import Image from "next/image"
import { Star } from "lucide-react"

interface TestimonialCardProps {
  name: string
  role: string
  content: string
  image?: string | null
}

export function TestimonialCard({ name, role, content, image }: TestimonialCardProps) {
  return (
    <div className="bg-background p-6 rounded-lg shadow-md">
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-[#3eb249] text-[#3eb249]" />
        ))}
      </div>
      <p className="text-muted-foreground mb-6 italic">"{content}"</p>
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image src={image || "/members/publicProfile.svg"} alt={name} fill className="object-cover" />
        </div>
        <div>
          <h4 className="font-bold">{name}</h4>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
    </div>
  )
}
