import React from "react";
import { aboutContent } from "@/lib/content";

const OurMissionAndVision = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-[#3eb249]/10 to-[#293070]/10">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-[#3eb249]">
              Our Mission
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {aboutContent.mission}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4 text-[#293070]">
              Our Vision
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {aboutContent.vision}
            </p>
          </div>
        </div>

        {aboutContent.story.length > 0 && (
          <div className="bg-white dark:bg-card p-8 rounded-lg shadow-md space-y-4">
            {aboutContent.story.map((paragraph, idx) => (
              <p key={idx} className="text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default OurMissionAndVision;
