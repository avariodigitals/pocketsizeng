"use client";

import { ArrowRight, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { useBlogPosts } from "@/lib/usePageData";

export default function BlogPage() {
  const posts = useBlogPosts().filter((p) => p.status === "published");

  return (
    <div>
      <section className="relative py-24 gradient-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">The Pocket Size Blog</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">Insights on procurement, budgeting, and smarter buying for African businesses.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <AnimatedSection key={post.id} delay={index * 0.08}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="h-full rounded-2xl border border-slate-100 bg-white p-6 card-premium card-hover">
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 border border-slate-100">
                        {post.tags[0] || "General"}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[#0B1120] group-hover:text-[#00B8A9] transition-colors">{post.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">{post.excerpt}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
                      <span className="flex items-center gap-1"><Calendar size={12} />{post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={12} />{post.author}</span>
                    </div>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium text-[#00B8A9]">
                      Read more
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
