'use client'

import { useState, useMemo } from 'react'
import type { Post } from '@/payload-types'
import { PostsToolbar } from './posts-toolbar'
import { PostsGrid } from './posts-grid'
import { PostsList } from './posts-list'

type Props = { posts: Post[] }

export function PostsContainer({ posts }: Props) {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const allCategories = useMemo(() => {
    const cats = new Set<string>()
    posts.forEach((p) =>
      p.categories?.forEach((c) => {
        if (c.category) cats.add(c.category)
      })
    )
    return Array.from(cats)
  }, [posts])

  const filtered = activeCategory
    ? posts.filter((p) =>
        p.categories?.some((c) => c.category === activeCategory)
      )
    : posts

  return (
    <section className="section-base border-t border-border/40">
      <div className="container-base">
        <PostsToolbar
          view={view}
          onViewChange={setView}
          categories={allCategories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          total={filtered.length}
        />
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            No posts in this category yet.
          </p>
        ) : view === 'grid' ? (
          <PostsGrid posts={filtered} />
        ) : (
          <PostsList posts={filtered} />
        )}
      </div>
    </section>
  )
}