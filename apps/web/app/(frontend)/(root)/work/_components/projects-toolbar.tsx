'use client'

import { cn } from '@hq/ui/lib/utils'
import { LayoutGrid, List, Star } from 'lucide-react'

type Props = {
  view: 'grid' | 'list'
  onViewChange: (v: 'grid' | 'list') => void
  featuredOnly: boolean
  onFeaturedChange: (v: boolean) => void
  total: number
}

export function ProjectsToolbar({
  view,
  onViewChange,
  featuredOnly,
  onFeaturedChange,
  total,
}: Props) {
  return (
    <div className="flex items-center justify-between mb-8">
      <p className="font-mono text-xs text-muted-foreground/60 uppercase tracking-wider">
        {total} project{total !== 1 ? 's' : ''}
      </p>

      <div className="flex items-center gap-3">
        {/* Featured toggle */}
        <button
          onClick={() => onFeaturedChange(!featuredOnly)}
          className={cn(
            'flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider px-3 py-1.5 rounded-full transition-colors duration-200',
            featuredOnly
              ? 'bg-foreground text-background'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Star size={11} />
          Featured
        </button>

        {/* View toggle */}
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