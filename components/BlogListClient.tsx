'use client'

import { useTranslations } from 'next-intl'
import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, BookOpen } from 'lucide-react'
import { BlogPostCard } from './BlogPostCard'
import type { PostItem } from '@/lib/defaultData'

interface BlogListClientProps {
  posts: PostItem[]
}

export function BlogListClient({ posts }: BlogListClientProps) {
  const t = useTranslations('Blog')
  const [selectedTag, setSelectedTag] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState<string>('')

  // Collect unique tags
  const allTags = useMemo(() => {
    const tagSet = new Set<string>()
    posts.forEach((post) => {
      post.tags?.forEach((t) => tagSet.add(t))
    })
    return ['All', ...Array.from(tagSet)]
  }, [posts])

  // Filter posts
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesTag =
        selectedTag === 'All' || (post.tags && post.tags.includes(selectedTag))
      const matchesSearch =
        searchQuery.trim() === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))

      return matchesTag && matchesSearch
    })
  }, [posts, selectedTag, searchQuery])

  return (
    <div className="w-full">
      {/* Search and Tag Filters Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 sm:mb-12">
        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder={t('search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-zinc-50 border border-zinc-200/90 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:bg-white transition-all shadow-2xs"
          />
        </div>

        {/* Tag Filters */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {allTags.map((tag) => {
            const isActive = selectedTag === tag
            return (
              <button
                key={tag === 'All' ? t('all') : tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-zinc-950 text-white shadow-2xs'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950'
                }`}
              >
                {tag === 'All' ? t('all') : tag}
              </button>
            )
          })}
        </div>
      </div>

      {/* Post Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-16 bg-zinc-50 rounded-3xl border border-dashed border-zinc-300">
          <BookOpen className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
          <p className="text-base font-medium text-zinc-700">{t('empty')}</p>
          <p className="text-xs text-zinc-500 mt-1">{t('clear')}</p>
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedTag('All')
            }}
            className="mt-4 px-4 py-1.5 rounded-full bg-zinc-900 text-white text-xs font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            {t('reset')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
              <motion.div
                key={post._id || post.slug}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="min-w-0"
              >
                <BlogPostCard
                  post={post}
                  imageSizes="(min-width: 1200px) 358px, (min-width: 1024px) calc((100vw - 128px) / 3), (min-width: 768px) calc((100vw - 96px) / 2), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
