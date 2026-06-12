import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { missionPiller } from "@/app/types/missionPillers";
import { missionPillerData } from "@/app/constants/missionPillerData";

function MissionPillarCard({ title, description }: missionPiller) {
  return (
    <div className="bg-card p-6 rounded-lg">
      <h3 className="text-xl font-bold mb-3 text-[#3eb249]">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

export default function OurMissionPage() {
  return (
    <div className="pt-30">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/about"
            className="flex items-center gap-2 text-[#3eb249] hover:text-[#35a042] mb-8 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to About
          </Link>

          <h1 className="text-4xl font-bold mb-8">Our Mission</h1>

          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            Our mission is to make a positive impact by currently focusing our
            efforts on three key areas: education support, healthcare services,
            and compassionate care for animals. Through these initiatives, we
            aim to bring meaningful and lasting change to the communities we
            serve.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">
            Core Pillars of Our Mission
          </h2>

          <div className="grid md:grid-cols-2 gap-8 my-8">
            {missionPillerData.map((pillar, index) => (
              <MissionPillarCard
                key={index}
                title={pillar.title}
                description={pillar.description}
              />
            ))}
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Everything we do is driven by empathy, responsibility, and the
            desire to make a real difference. With the support of our volunteers
            and donors, we continue working towards a more caring and inclusive
            society.
          </p>
        </div>
      </section>
    </div>
  );
}
