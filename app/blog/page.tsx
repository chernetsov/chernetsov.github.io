import Link from 'next/link'
import { getAllPosts } from '@/lib/mdx'

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="space-y-8">
      <h1 className="page-title">Blog</h1>
      <div className="grid gap-3 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.slug} className="card card-hover p-5">
            <Link href={`/blog/${post.slug}`} className="block">
              <h2 className="mb-1.5 text-[18px] text-fg">{post.title}</h2>
              <time className="text-[13px] text-faint">{post.date}</time>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{post.description}</p>
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}
