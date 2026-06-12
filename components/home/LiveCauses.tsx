"use client";

import { motion } from "framer-motion";
import { LiveCase } from "@/app/types/liveCauses";
import Link from "next/link";

type Props = {
  data: LiveCase[];
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function LiveCausesSection({ data }: Props) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Live Causes</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Your support can make a real difference. Explore our ongoing causes
            and help us bring care, protection, and hope where it’s needed most.
          </p>
        </div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {data.map((cause) => {
            return (
              <motion.div
                key={cause.id}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: "easeOut" },
                  },
                }}
                className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
              >
                {/* Title */}
                <h3 className="text-xl font-bold mb-3">{cause.title}</h3>

                {/* Description */}
                <p className="text-muted-foreground mb-5 leading-relaxed">
                  {cause.description}
                </p>

                {/* Footer */}
                <div className="mt-auto text-end">
                  <Link href="/donate">
                    <button className="bg-[#3eb249] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#35a042] transition-colors cursor-pointer">
                      Donate Now
                    </button>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
