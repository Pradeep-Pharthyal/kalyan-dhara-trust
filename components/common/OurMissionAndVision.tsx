import React from "react";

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
              Our mission is to create meaningful impact by focusing our efforts
              on education support, healthcare services, and compassionate care
              for animals. Through practical actions and community involvement,
              we aim to support those in need with dignity, care, and
              responsibility.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4 text-[#293070]">
              Our Vision
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We envision a caring and inclusive society where people have
              access to basic education and healthcare, and where animals are
              treated with kindness and respect. A future built on empathy,
              responsibility, and collective effort.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-card p-8 rounded-lg shadow-md">
          {/* <h2 className="text-2xl font-bold mb-4">Our Story</h2> */}
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Kalyan Dhara Trust is driven by a simple belief — real change begins
            with compassion and responsible action. Our work focuses on
            supporting communities through education assistance, healthcare
            services, and compassionate care for animals.
          </p>

          <p className="text-muted-foreground leading-relaxed">
            With the support of dedicated volunteers, donors, and community
            partners, we continue to serve those in need by addressing real
            challenges and creating meaningful impact where it matters most.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurMissionAndVision;
