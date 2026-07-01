'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

// Matches the `languages` map you pass into CodeBlock() in payload.config.ts —
// stored values are the short keys ('ts', 'tsx', ...), this maps them to labels.
const LANGUAGE_LABELS: Record<string, string> = {
  plaintext: 'Plain Text',
  js: 'JavaScript',
  ts: 'TypeScript',
  tsx: 'TSX',
  jsx: 'JSX',
  python: 'Python',
  bash: 'Bash',
}

type Props = {
  code: string
  language?: string | null
}

export function CodeBlockRenderer({ code, language }: Props) {
  const [copied, setCopied] = useState(false)

  if (!code) return null

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // clipboard permission denied — button just won't confirm, no need to surface an error
    }
  }

  return (
    <div className="not-prose my-8 overflow-hidden rounded-[14px] border border-border bg-foreground/[0.03]">
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <span className="font-mono text-xs uppercase tracking-wider text-foreground/55">
          {language ? (LANGUAGE_LABELS[language] ?? language) : 'Code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs uppercase tracking-wider text-foreground/55 transition-colors duration-200 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          {copied ? (
            <>
              <Check size={12} />
              Copied
            </>
          ) : (
            <>
              <Copy size={12} />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4">
        <code className="font-mono text-[13px] leading-relaxed text-foreground/85">{code}</code>
      </pre>
    </div>
  )
}