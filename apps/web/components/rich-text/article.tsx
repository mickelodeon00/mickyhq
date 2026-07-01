import type { CSSProperties } from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { jsxConverters } from '@/components/rich-text/converters'

// Ties Tailwind Typography's color vars to the project's actual design tokens,
// scoped via inline style (no globals.css changes needed). Without this,
// prose-neutral/dark:prose-invert fall back to their own gray scale for
// anything not explicitly overridden — table borders, bullets, code —
// which reads as disconnected from the rest of the page.
const proseVars = {
  '--tw-prose-body': 'var(--foreground)',
  '--tw-prose-headings': 'var(--foreground)',
  '--tw-prose-lead': 'var(--foreground)',
  '--tw-prose-links': 'var(--primary)',
  '--tw-prose-bold': 'var(--foreground)',
  '--tw-prose-counters': 'var(--muted-foreground)',
  '--tw-prose-bullets': 'var(--muted-foreground)',
  '--tw-prose-hr': 'var(--border)',
  '--tw-prose-quotes': 'var(--foreground)',
  '--tw-prose-quote-borders': 'var(--primary)',
  '--tw-prose-captions': 'var(--muted-foreground)',
  '--tw-prose-code': 'var(--foreground)',
  '--tw-prose-pre-code': 'var(--foreground)',
  '--tw-prose-pre-bg': 'var(--muted)',
  '--tw-prose-th-borders': 'var(--border)',
  '--tw-prose-td-borders': 'var(--border)',
} as CSSProperties

type Props = {
  content: SerializedEditorState
  /**
   * 'reading' — full blog scale (prose-xl body text), for long-form posts.
   * 'showcase' — project scale: still fully readable (prose-lg, not shrunk
   * below comfortable reading size), just slightly tighter spacing/headings
   * since project descriptions tend to be short and sit alongside other
   * structured sections (stack, highlights, links) rather than carrying
   * the whole page on their own.
   */
  variant?: 'reading' | 'showcase'
  className?: string
}

const variantClasses: Record<NonNullable<Props['variant']>, string> = {
  reading: `
    prose-h2:text-3xl prose-h3:text-2xl
    prose-p:text-xl prose-p:leading-relaxed
    prose-blockquote:text-lg
    prose-ul:my-5 prose-ol:my-5 prose-li:my-1.5
    prose-img:max-h-[420px]
  `,
  showcase: `
    prose-h2:text-2xl prose-h3:text-xl
    prose-p:text-lg prose-p:leading-relaxed
    prose-blockquote:text-base
    prose-ul:my-4 prose-ol:my-4 prose-li:my-1
    prose-img:max-h-[360px]
  `,
}

/**
 * Article — shared rich-text renderer for both blog posts and project
 * descriptions. Keeps one source of truth for the long Tailwind Typography
 * className block instead of duplicating it per page.
 */
export function Article({ content, variant = 'reading', className = '' }: Props) {
  if (!content) return null

  return (
    <article
      style={proseVars}
      className={`
        prose max-w-none
        prose-headings:font-bold prose-headings:tracking-tight
        prose-p:text-muted-foreground dark:prose-p:text-foreground/75
        prose-a:no-underline hover:prose-a:underline
        prose-strong:font-semibold
        prose-code:text-sm prose-code:bg-foreground/[0.12] prose-code:border prose-code:border-border prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:font-mono prose-code:font-medium prose-code:before:content-none prose-code:after:content-none
        prose-pre:border prose-pre:border-border prose-pre:rounded-[14px]
        prose-img:rounded-[14px] prose-img:border prose-img:border-border prose-img:w-auto
        ${variantClasses[variant]}
        ${className}
      `}
    >
      <RichText data={content} converters={jsxConverters} />
    </article>
  )
}