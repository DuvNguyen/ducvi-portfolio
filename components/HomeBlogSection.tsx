import Link from 'next/link'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { BlogPostCard } from './BlogPostCard'
import type { PostItem } from '@/lib/defaultData'

interface HomeBlogSectionProps {
  posts: PostItem[]
}

export function HomeBlogSection({ posts }: HomeBlogSectionProps) {
  if (!posts || posts.length === 0) return null

  return (
    <section className="w-full py-8 sm:py-12 md:py-16 px-3.5 sm:px-6 md:px-8 max-w-[1200px] mx-auto">
      <div className="bg-white rounded-[28px] sm:rounded-[36px] md:rounded-[44px] border border-black/[0.06] p-5 sm:p-10 md:p-14 shadow-2xs">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10 pb-6 border-b border-zinc-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-zinc-200/80 bg-zinc-50 text-zinc-700 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              <BookOpen className="w-3.5 h-3.5 text-zinc-600" />
              Technical Writing & Insights
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-950">
              Engineering Notes & Architecture
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-600 max-w-xl">
              Practical write-ups on backend distributed patterns, database query performance, and security architecture.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-950 hover:text-zinc-600 transition-colors group self-start sm:self-auto shrink-0"
          >
            Browse all articles
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <BlogPostCard
              key={post._id || post.slug}
              post={post}
              heading="h3"
              imageSizes="(min-width: 1200px) 325px, (min-width: 1024px) calc((100vw - 226px) / 3), (min-width: 768px) calc((100vw - 202px) / 2), (min-width: 640px) calc(100vw - 130px), calc(100vw - 70px)"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
