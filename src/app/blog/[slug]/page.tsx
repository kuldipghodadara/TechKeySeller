import { blogPosts } from '@/lib/blogData';
import ArticleClient from './ArticleClient';
import { notFound } from 'next/navigation';
import { generateSEOMetadata } from '@/lib/seo';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) {
    return generateSEOMetadata({
      title: "Article Not Found | LabelPrime",
      description: "The requested article could not be found.",
      path: "/blog"
    });
  }

  return generateSEOMetadata({
    title: `${post.title} | LabelPrime Blog`,
    description: post.excerpt,
    path: `/blog/${post.slug}`
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) {
    notFound();
  }

  return <ArticleClient post={post} />;
}
