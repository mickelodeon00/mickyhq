'use client'

import { cn } from '@hq/ui/lib/utils'
import { LayoutGrid, List } from 'lucide-react'

type Props = {
  view: 'grid' | 'list'
  onViewChange: (v: 'grid' | 'list') => void
  categories: string[]
  activeCategory: string | null
  onCategoryChange: (c: string | null) => void
  total: number
}

export function PostsToolbar({
  view,
  onViewChange,
  categories,
  activeCategory,
  onCategoryChange,
  total,
}: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-8">
      {/* Category pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => onCategoryChange(null)}
          className={cn(
            'font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full transition-colors duration-200',
            activeCategory === null
              ? 'bg-foreground text-background'
              : 'text-muted-foreground hover:text-foreground bg-foreground/[0.04] border border-border/50'
          )}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(activeCategory === cat ? null : cat)}
            className={cn(
              'font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full transition-colors duration-200',
              activeCategory === cat
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground bg-foreground/[0.04] border border-border/50'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] text-muted-foreground/50 uppercase tracking-wider">
          {total} post{total !== 1 ? 's' : ''}
        </span>
        <div className="flex items-center gap-1 bg-foreground/[0.06] rounded-full p-1">
          <button
            onClick={() => onViewChange('grid')}
            className={cn(
              'p-1.5 rounded-full transition-colors duration-200',
              view === 'grid'
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <LayoutGrid size={13} />
          </button>
          <button
            onClick={() => onViewChange('list')}
            className={cn(
              'p-1.5 rounded-full transition-colors duration-200',
              view === 'list'
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <List size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}