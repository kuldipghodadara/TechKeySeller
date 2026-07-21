"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { blogPosts } from "@/lib/blogData";
import { Clock, Calendar, ArrowRight, BookOpen } from "lucide-react";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

export default function BlogClient() {
  return (
    <PageWithAdsLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Blog Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm font-bold text-blue-600 uppercase tracking-wider"
          >
            <BookOpen size={16} /> LabelPrime Insights
          </motion.div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            eCommerce Logistics & Tech Blog
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 font-medium leading-relaxed">
            Expert strategies, technical deep dives, and practical guides on scaling your warehouse operations, automating shipping labels, and navigating the complexities of Amazon, Flipkart, and Meesho.
          </p>
        </div>

        {/* AdSense In-Content Slot 1 */}
        <div className="w-full flex justify-center my-12">
          <div id="ad-in-content-blog-1" className="bg-slate-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-xs text-slate-400 min-h-[90px] w-full max-w-[728px] border border-slate-200">
            <span className="opacity-50">Advertisement</span>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <article className="flex flex-col h-full bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 overflow-hidden">
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider rounded-full">
                        {post.category}
                      </span>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    
                    <p className="text-slate-600 leading-relaxed mb-6 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>
                    
                    <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-4 text-sm text-slate-500 font-medium">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={16} />
                          {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock size={16} />
                          {post.readTime}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 flex items-center gap-2 text-blue-600 font-bold text-sm group-hover:translate-x-1 transition-transform">
                      Read Full Article <ArrowRight size={16} />
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* AdSense In-Content Slot 2 */}
        <div className="w-full flex justify-center mt-16">
          <div id="ad-in-content-blog-2" className="bg-slate-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-xs text-slate-400 min-h-[90px] w-full max-w-[728px] border border-slate-200">
            <span className="opacity-50">Advertisement</span>
          </div>
        </div>

      </div>
    </PageWithAdsLayout>
  );
}
