import React from "react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import Markdoc from "@markdoc/markdoc"
import { ArrowLeft, Calendar, User } from "lucide-react"
import { formatPostDate, getPost, getPosts } from "@/lib/content/blog"

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  return post ? { title: post.title, description: post.excerpt } : {}
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const { node } = await post.content()
  const body = Markdoc.renderers.react(Markdoc.transform(node), React)

  return (
    <div className="pt-30">
      <article className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="flex items-center gap-2 text-[#3eb249] hover:text-[#35a042] mb-8 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          {post.category && (
            <span className="bg-[#3eb249] text-white px-3 py-1 rounded-full text-xs font-semibold">
              {post.category}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl font-bold mt-4 mb-4 text-balance">{post.title}</h1>

          <div className="flex flex-wrap gap-6 mb-8 text-sm text-muted-foreground">
            {post.author && (
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </span>
            )}
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {formatPostDate(post.date)}
            </span>
          </div>

          {post.image && (
            <div className="relative h-80 mb-10 rounded-lg overflow-hidden">
              <Image src={post.image} alt={post.title} fill className="object-cover" priority />
            </div>
          )}

          <div className="leading-relaxed text-foreground [&_p]:mb-5 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-8 [&_h3]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-5 [&_li]:mb-1 [&_a]:text-[#3eb249] [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-[#3eb249] [&_blockquote]:pl-4 [&_blockquote]:italic [&_img]:rounded-lg [&_img]:my-6">
            {body}
          </div>
        </div>
      </article>
    </div>
  )
}
