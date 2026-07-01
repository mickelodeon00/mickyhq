import type { DefaultNodeTypes, SerializedBlockNode } from '@payloadcms/richtext-lexical'
import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import { CodeBlockRenderer } from './code-block'
// import { CodeBlockRenderer } from './code-block'

type CodeBlockFields = {
  blockType: 'code'
  code: string
  language?: string
}

// Extend the default node types with the custom block(s) you've registered
// in BlocksFeature — add more union members here as you add more blocks.
type NodeTypes = DefaultNodeTypes | SerializedBlockNode<CodeBlockFields>

export const jsxConverters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  blocks: {
    // Key must match the block's slug exactly — this is what was missing,
    // which is why it was falling through to "Unknown node".
    code: ({ node }) => (
      <CodeBlockRenderer code={node.fields.code} language={node.fields.language} />
    ),
  },
})