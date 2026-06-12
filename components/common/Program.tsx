"use client";

import { useState } from "react";
import { Programs } from "@/app/types/program";
import Link from "next/link";

interface ProgramsProps {
  data: Programs[];
}

const Program = ({ data }: ProgramsProps) => {
  const [showComingSoon, setShowComingSoon] = useState(false);

  const visiblePrograms = showComingSoon
    ? data
    : data.filter((program) => program.isActive);

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePrograms.map((program) => {
          const Icon = program.icon;
          const isComingSoon = program.status === "coming-soon";

          return (
            <div
              key={program.id}
              className={`relative bg-background rounded-xl p-6 shadow-md transition-all duration-300
                ${
                  isComingSoon
                    ? "opacity-60 cursor-not-allowed"
                    : "hover:shadow-xl hover:scale-105"
                }`}
            >
              {/* Coming Soon Badge */}
              {isComingSoon && (
                <span className="absolute top-3 right-3 rounded-full bg-gray-800 px-3 py-1 text-xs text-white">
                  Coming Soon
                </span>
              )}

              <div
                className={`w-14 h-14 rounded-lg bg-linear-to-br ${program.color} flex items-center justify-center mb-4`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-xl font-bold mb-2">
                {program.title}
              </h3>

              <p className="text-muted-foreground mb-4">
                {program.description}
              </p>

              {program.isActive ? (
                <Link
                  href={`/programs/${program.id}`}
                  className="text-[#3eb249] font-semibold hover:underline"
                >
                  View Details →
                </Link>
              ) : (
                <span className="text-gray-400 font-semibold">
                  Launching Soon →
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* View More / View Less Button */}
      {data.some((p) => !p.isActive) && (
        <div className="text-center mt-10">
          <button
            onClick={() => setShowComingSoon(!showComingSoon)}
            className="px-6 py-3 rounded-lg bg-[#3eb249] text-white font-semibold hover:bg-[#35a042] transition-colors cursor-pointer"
          >
            {showComingSoon ? "View Less Programs" : "Upcomming Programs"}
          </button>
        </div>
      )}
    </>
  );
};

export default Program;
