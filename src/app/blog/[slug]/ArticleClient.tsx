"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BlogPost } from "@/lib/blogData";
import { Clock, Calendar, ArrowLeft, User } from "lucide-react";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";
import { articleSchema } from "@/lib/schema";
import Script from "next/script";

export default function ArticleClient({ post }: { post: BlogPost }) {
  // Generate schema for this specific article
  const schema = articleSchema({
    title: post.title,
    description: post.excerpt,
    url: `https://www.labelprime.in/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.date, // Use publish date as modified date if none exists
    image: "https://www.labelprime.in/og-image.png", // Default image
    authorName: post.author
  });

  return (
    <PageWithAdsLayout>
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Back Navigation */}
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors mb-8"
        >
          <ArrowLeft size={16} /> Back to Blog
        </Link>

        {/* Article Header */}
        <header className="mb-12 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="px-4 py-1.5 bg-blue-50 text-blue-600 text-sm font-bold uppercase tracking-wider rounded-full inline-block mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 mt-8 pt-6 border-t border-slate-200 text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">Written by</p>
                  <p className="text-slate-700 font-bold">{post.author}</p>
                </div>
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{post.readTime}</span>
              </div>
            </div>
          </motion.div>
        </header>

        {/* AdSense In-Content Slot 1 */}
        <div className="w-full flex justify-center mb-12">
          <div id="ad-in-content-article-1" className="bg-slate-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-xs text-slate-400 min-h-[90px] w-full max-w-[728px] border border-slate-200">
            <span className="opacity-50">Advertisement</span>
          </div>
        </div>

        {/* Article Content */}
        <article className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600 hover:prose-a:text-blue-500 prose-img:rounded-2xl prose-img:shadow-lg prose-p:leading-relaxed">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>

        {/* AdSense In-Content Slot 2 */}
        <div className="w-full flex justify-center mt-16 pt-16 border-t border-slate-200">
          <div id="ad-in-content-article-2" className="bg-slate-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-xs text-slate-400 min-h-[90px] w-full max-w-[728px] border border-slate-200">
            <span className="opacity-50">Advertisement</span>
          </div>
        </div>

      </div>
    </PageWithAdsLayout>
  );
}
