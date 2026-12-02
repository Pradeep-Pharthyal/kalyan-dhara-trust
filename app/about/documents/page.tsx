import Link from "next/link"
import { ArrowLeft, FileDown } from "lucide-react"
import { documentsContent } from "@/lib/content"

export default function DocumentsPage() {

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

            <h1 className="text-4xl font-bold mb-4">Documents & Certifications</h1>
            <p className="text-lg text-muted-foreground mb-12">
              {documentsContent.intro}
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {documentsContent.items.map((doc, idx) => (
                <div
                  key={idx}
                  className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-lg font-bold mb-2">{doc.title}</h3>
                  <p className="text-muted-foreground mb-4">{doc.description}</p>
                  {doc.file ? (
                    <a
                      href={doc.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#3eb249] hover:text-[#35a042] font-semibold transition-colors"
                    >
                      <FileDown className="w-4 h-4" />
                      Download PDF
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-muted-foreground font-semibold">
                      <FileDown className="w-4 h-4" />
                      Coming soon
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-16 bg-linear-to-r from-[#3eb249]/10 to-[#293070]/10 p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Transparency & Accountability</h2>
              <p className="text-muted-foreground mb-4">
                {documentsContent.transparency}
              </p>
              <Link href="/contact" className="inline-block text-[#3eb249] hover:text-[#35a042] font-semibold">
                Get in Touch →
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  )
}
