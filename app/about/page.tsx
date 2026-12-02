"use client";
import { TeamMember } from "@/components/about/team-member";
import { TestimonialCard } from "@/components/about/testimonial-card";
import Hero from "@/components/common/Hero";
import Program from "@/components/common/Program";
import OurMissionAndVision from "@/components/common/OurMissionAndVision";
import ImpactStats from "@/components/common/ImpactStats";
import { pageHeaders, programsData, teamData, testimonialsData } from "@/lib/content";

export default function AboutPage() {
  return (
    <>
      <div className="pt-30">
        <Hero data={pageHeaders.about} />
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
        <ImpactStats />
      </div>
    </>
  );
}
