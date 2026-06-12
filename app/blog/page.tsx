"use client"

import Link from "next/link"
import Image from "next/image"
import { Footer } from "@/components/footer"
import { Calendar, User, ArrowRight } from "lucide-react"
import Hero from "@/components/common/Hero"
import { blogHeroDetails } from "../constants/heroDetails"

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: "Education Transforms Lives: Our Latest Initiative",
      excerpt:
        "Discover how our education support program is making a real difference in students' lives and opening doors to new opportunities.",
      image: "/diverse-students-learning.png",
      author: "Rajesh Kumar",
      date: "Dec 15, 2024",
      category: "Education",
    },
    {
      id: 2,
      title: "Healthcare for All: Our Community Medical Camps",
      excerpt:
        "Learn about our successful medical camps that have brought healthcare services to remote villages and underserved communities.",
      image: "/healthcare-abstract.png",
      author: "Dr. Priya Singh",
      date: "Dec 10, 2024",
      category: "Healthcare",
    },
    {
      id: 3,
      title: "Women Empowerment Through Skill Development",
      excerpt:
        "Meet the women entrepreneurs who have transformed their lives through our skill development and business training programs.",
      image: "/diverse-group-women.png",
      author: "Neha Sharma",
      date: "Dec 5, 2024",
      category: "Women Empowerment",
    },
    {
      id: 4,
      title: "Environmental Conservation Success Stories",
      excerpt:
        "Our tree plantation drive has reached a milestone of 50,000 trees planted. Learn about the environmental impact and community involvement.",
      image: "/lush-rainforest.png",
      author: "Amit Patel",
      date: "Nov 28, 2024",
      category: "Environment",
    },
    {
      id: 5,
      title: "Child Welfare: Safe Spaces for Our Future",
      excerpt:
        "Explore how we're creating safe spaces and nurturing development programs for vulnerable children in our communities.",
      image: "/diverse-children-playing.png",
      author: "Meera Devi",
      date: "Nov 20, 2024",
      category: "Child Welfare",
    },
    {
      id: 6,
      title: "Community Development Projects Making a Difference",
      excerpt:
        "Witness the transformation of communities through our sustainable development initiatives and infrastructure projects.",
      image: "/diverse-community-gathering.png",
      author: "Vikram Singh",
      date: "Nov 15, 2024",
      category: "Community",
    },
  ]

  return (
    <>
      <div className="pt-30">
        {/* Hero */}
        <Hero data={blogHeroDetails} />

        {/* Blog Posts */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow group"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#3eb249] text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 line-clamp-2">{post.title}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>

                    {/* Meta */}
                    <div className="flex flex-col gap-3 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>

                    {/* CTA */}
                    <Link
                      href={`/blog/${post.id}`}
                      className="inline-flex items-center gap-2 text-[#3eb249] font-semibold hover:underline group/link"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-6">
              Subscribe to our newsletter to get the latest updates on our programs and impact stories.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3eb249]"
              />
              <button
                type="submit"
                className="bg-[#3eb249] text-white px-6 py-3 rounded-lg hover:bg-[#35a042] transition-colors font-semibold"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  )
}
