import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BlogPostLayoutProps {
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  children: React.ReactNode;
}

const BlogPostLayout: React.FC<BlogPostLayoutProps> = ({ title, date, readTime, tags, children }) => {
  return (
    <div className="blog-post-container max-w-[800px] mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-20">

      {/* Back Button */}
      <Link
        to="/reads"
        className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-950 transition-colors mb-10 text-sm font-medium no-underline"
      >
        <ArrowLeft size={16} />
        <span className="font-label-caps text-xs uppercase tracking-wider">Back to Digest</span>
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12 sm:mb-16"
      >
        <div className="flex gap-2 mb-5 flex-wrap">
          {tags.map(tag => (
            <span
              key={tag}
              className="font-label-caps text-[10px] text-zinc-600 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="font-display-lg text-3xl sm:text-5xl text-zinc-950 tracking-tight font-normal leading-tight mb-6">
          {title}
        </h1>
        <div className="flex gap-6 border-t border-zinc-200 pt-5 text-zinc-500">
          <div className="flex items-center gap-2">
            <Calendar size={15} />
            <span className="font-mono text-xs">{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={15} />
            <span className="font-mono text-xs">{readTime}</span>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="blog-content"
      >
        {children}
      </motion.div>

      <style>{`
        .blog-content {
          font-size: 1.0625rem;
          line-height: 1.8;
          color: #3f3f46;
        }
        
        .blog-content h2 {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          font-size: 1.75rem;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #09090b;
          margin-top: 3.5rem;
          margin-bottom: 1.25rem;
          line-height: 1.25;
        }

        .blog-content h3 {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          font-size: 1.35rem;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #09090b;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
          line-height: 1.3;
        }

        .blog-content p {
          margin-bottom: 1.5rem;
        }

        .blog-content ul {
          list-style-type: disc;
          margin-bottom: 1.75rem;
          padding-left: 1.5rem;
        }

        .blog-content ol {
          list-style-type: decimal;
          margin-bottom: 1.75rem;
          padding-left: 1.5rem;
        }

        .blog-content li {
          margin-bottom: 0.65rem;
        }

        .blog-content strong {
          color: #09090b;
          font-weight: 600;
        }

        .blog-content code {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
          background: #f4f4f5;
          border: 1px solid #e4e4e7;
          padding: 0.125rem 0.375rem;
          border-radius: 6px;
          font-size: 0.875em;
          color: #09090b;
        }

        .blog-content pre {
          background: #09090b;
          color: #f4f4f5;
          padding: 1.25rem 1.5rem;
          border-radius: 12px;
          overflow-x: auto;
          margin-bottom: 2rem;
          border: 1px solid #27272a;
          line-height: 1.65;
        }

        .blog-content pre code {
          background: transparent;
          border: none;
          padding: 0;
          color: #f4f4f5;
          font-size: 0.875rem;
          white-space: pre;
        }
      `}</style>
    </div>
  );
};

export default BlogPostLayout;
