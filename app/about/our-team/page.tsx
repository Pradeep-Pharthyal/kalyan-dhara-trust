import { TeamMember } from "@/components/about/team-member"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { teamData } from "@/app/constants/teamAndTestimonial"

export default function OurTeamPage() {
  

  return (
    <>
      <div className="pt-30">
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <Link
              href="/about"
              className="flex items-center gap-2 text-[#3eb249] hover:text-[#35a042] mb-8 font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to About
            </Link>

            <h1 className="text-4xl font-bold mb-4">Our Dedicated Team</h1>
            <p className="text-lg text-muted-foreground mb-12">
              Meet the passionate individuals who work tirelessly to make a difference in our communities.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamData.map((member, idx) => (
                <TeamMember key={idx} {...member} />
              ))}
            </div>

            <div className="mt-16 bg-card p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Join Our Team</h2>
              <p className="text-muted-foreground mb-6">
                Are you passionate about making a difference? We're always looking for dedicated volunteers and team
                members who share our vision. Get in touch with us to learn about opportunities to contribute to our
                mission.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-[#3eb249] text-white px-8 py-3 rounded-lg hover:bg-[#35a042] transition-colors font-semibold"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  )
}
