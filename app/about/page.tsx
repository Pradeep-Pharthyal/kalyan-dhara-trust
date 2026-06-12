"use client";
import { TeamMember } from "@/components/about/team-member";
import { TestimonialCard } from "@/components/about/testimonial-card";
import Hero from "@/components/common/Hero";
import { aboutHeroDetails } from "../constants/heroDetails";
import { programsData } from "../constants/programsData";
import Program from "@/components/common/Program";
import { teamData, testimonialsData } from "../constants/teamAndTestimonial";
import OurMissionAndVision from "@/components/common/OurMissionAndVision";

export default function AboutPage() {
  return (
    <>
      <div className="pt-30">
        <Hero data={aboutHeroDetails} />
        {/* Mission & Vision */}
        <OurMissionAndVision/>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Our Programs
            </h2>
            <Program data={programsData} />
          </div>
        </section>

        {/* Team */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Team</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
              {teamData.map((member, idx) => (
                <TeamMember key={idx} {...member} />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Testimonials
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonialsData.map((testimonial, idx) => (
                <TestimonialCard key={idx} {...testimonial} />
              ))}
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Impact</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { number: "50,000+", label: "Lives Touched" },
                { number: "150+", label: "Programs Active" },
                { number: "500+", label: "Volunteers" },
                { number: "2M+", label: "Funds Raised" },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-4xl font-bold text-[#3eb249] mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
