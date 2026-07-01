import type { Post } from '@/payload-types'
import { motion } from 'motion/react'
import { PostCard } from './post-card'
import { staggerContainer, fadeUp } from '@/lib/motion/variants'
import { AnimateIn } from '@/lib/motion/animats-in'

type Props = { posts: Post[] }

export function PostsGrid({ posts }: Props) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.05 }}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {posts.map((post) => (
        <AnimateIn key={post.id} variants={fadeUp}>
          <PostCard post={post} />
        </AnimateIn>
      ))}
    </motion.div>
  )
}