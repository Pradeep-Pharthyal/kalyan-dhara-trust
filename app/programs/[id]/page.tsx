"use client";

import Link from "next/link";
import { ChevronLeft, Phone, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { programsData } from "@/app/constants/programsData";
import Program from "@/components/common/Program";
import TaxBenefitNotice from "@/components/common/TaxBenefitNotice";

export default function ProgramDetailPage() {
  const [isVisible, setIsVisible] = useState(false);
  const { id } = useParams();
  const program = programsData.find((p) => p.id === id);
  console.log("this is id--->", id);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // if (!program) {
  //   return (
  //     <div className="pt-30 flex items-center justify-center h-screen">
  //       <div className="text-center">
  //         <h1 className="text-2xl font-bold mb-4">Program not found</h1>
  //         <Link
  //           href="/programs"
  //           className="text-[#3eb249] font-semibold hover:underline"
  //         >
  //           Back to Programs
  //         </Link>
  //       </div>
  //     </div>
  //   );
  // }


  return (
    <>
      <div className="pt-40">
        {/* Back Button */}
        <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
          <Link
            href="/programs"
            className="flex items-center gap-2 text-[#3eb249] font-semibold hover:underline"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Programs
          </Link>
        </div>

        {/* Main Content */}
        {/* Left Column - Main Content */}
        {id === "upcomming-programs" ? (
          <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
             <TaxBenefitNotice className="mb-8 rounded-lg" />
            <div className="max-w-6xl mx-auto">
              <Program data={programsData.slice(3, programsData.length)} />
            </div>
          </section>
        ) : (
          <section className="py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">
                  {program?.title}
                </h1>

                {/* Image Carousel */}
                <div className="mb-8 rounded-lg overflow-hidden h-80">
                  <img
                    src={program?.image || "/placeholder.svg"}
                    alt={program?.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Description */}
                <p className="text-base text-foreground mb-8 leading-relaxed whitespace-pre-wrap">
                  {program?.detailedDescription}
                </p>

                {/* Mission and Objective Cards with Animation */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                  <div
                    className={`bg-card border-2 border-[#3eb249] p-6 rounded-lg transform transition-all duration-1000 ease-out ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-[#3eb249] rounded-lg flex items-center justify-center text-2xl">
                        🎯
                      </div>
                      <h3 className="text-xl font-bold">Our Mission</h3>
                    </div>
                    <p className="text-muted-foreground">{program?.mission}</p>
                  </div>

                  <div
                    className={`bg-card border-2 border-[#293070] p-6 rounded-lg transform transition-all duration-1000 ease-out ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                    style={{
                      transitionDelay: isVisible ? "200ms" : "0ms",
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-[#293070] rounded-lg flex items-center justify-center text-2xl">
                        📋
                      </div>
                      <h3 className="text-xl font-bold">Our Objective</h3>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {program?.objectives.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#3eb249] font-bold">•</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Impact Section */}
                <div className="mb-12">
                  <h2 className="text-2xl font-bold mb-6">Our Impact</h2>
                  <div className="grid md:grid-cols-3 gap-4">
                    {program?.impact.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-card p-6 rounded-lg text-center border border-border"
                      >
                        <div className="text-3xl font-bold text-[#3eb249] mb-2">
                          {item.value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {item.metric}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column - Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Programs Sidebar */}
                <div className="bg-card rounded-lg overflow-hidden border border-border">
                  <div className="bg-[#3eb249] text-white px-6 py-4">
                    <h3 className="font-bold text-lg">Programs</h3>
                  </div>
                  <div className="divide-y">
                    {programsData.map((prog) => {
                      const isComingSoon = prog.status === "coming-soon";

                      return isComingSoon ? (
                        // 🚧 Coming Soon (Disabled)
                        <div
                          key={prog.id}
                          className="p-4 opacity-60 cursor-not-allowed flex items-center justify-between"
                        >
                          <span className="text-sm font-semibold text-foreground">
                            {prog.title}
                          </span>
                          <span className="text-xs bg-gray-800 text-white px-2 py-1 rounded-full">
                            Coming Soon
                          </span>
                        </div>
                      ) : (
                        // ✅ Active Program
                        <Link
                          key={prog.id}
                          href={`/programs/${prog.id}`}
                          className={`p-4 hover:bg-muted transition-colors block ${
                            prog.id === id
                              ? "bg-[#3eb249]/10 border-l-4 border-[#3eb249]"
                              : ""
                          }`}
                        >
                          <div className="text-sm font-semibold text-foreground">
                            {prog.title}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Information Card */}
                <div className="bg-card rounded-lg p-6 border border-border">
                  <h3 className="text-lg font-bold mb-4">
                    Have any Questions?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Call us Today
                  </p>
                  <div className="space-y-3">
                    <a
                      href="tel:+919419348783"
                      className="flex items-center gap-3 text-[#3eb249] font-semibold hover:underline"
                    >
                      <Phone className="w-5 h-5" />
                      <span>+91-7302016664</span>
                    </a>
                    <a
                      href="mailto:info@kalyandharatrust.org"
                      className="flex items-center gap-3 text-[#3eb249] font-semibold hover:underline"
                    >
                      <Mail className="w-5 h-5" />
                      <span className="text-sm">info@kalyandharatrust.org</span>
                    </a>
                  </div>
                </div>

                {/* Donate Now Card */}
                <Link
                  href="/donate"
                  className="bg-linear-to-br from-[#3eb249] to-[#2d8f38] text-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow block"
                >
                  <h3 className="text-lg font-bold mb-2">
                    {program?.donateCardTitle}
                  </h3>
                  <p className="text-sm mb-4">
                    {program?.donateCardDescription}
                  </p>
                   <TaxBenefitNotice className="mb-8 rounded-lg" />
                  <button className="bg-white text-[#3eb249] px-6 py-2 rounded font-bold hover:bg-gray-100 transition-colors w-full cursor-pointer">
                    Donate Now →
                  </button>
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
