import BlogClient from './BlogClient';
import { generateSEOMetadata } from '@/lib/seo';

export const metadata = generateSEOMetadata({
  title: "eCommerce Logistics & Tech Blog | LabelPrime",
  description: "Read expert articles, guides, and strategies on optimizing warehouse logistics, label printing, and scaling your eCommerce operations on Amazon, Flipkart, and Meesho.",
  path: "/blog"
});

export default function BlogPage() {
  return <BlogClient />;
}
