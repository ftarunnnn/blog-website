import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Article } from "../data/articles";
import { fadeInSlanted } from "../hooks/useScrollReveal";

interface ArticleCardProps {
  article: Article;
  index: number;
}

export default function ArticleCard({ article, index }: ArticleCardProps) {
  return (
    <motion.article
      variants={fadeInSlanted}
      custom={index}
      className="group flex flex-col h-full bg-brand-background border border-brand-border rounded-sm hover:-translate-y-1 transition-all duration-300 ease-out"
    >
      <Link to={`/article/${article.id}`} className="block relative aspect-[16/10] overflow-hidden bg-stone-100 border-b border-brand-border">
        {/* Card Image */}
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover transform group-hover:scale-[1.04] transition-transform duration-[800ms] ease-out"
          loading="lazy"
        />
        {/* Category Overlay tag */}
        <span className="absolute top-4 left-4 bg-brand-background text-brand-text border border-brand-border text-[9px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 shadow-sm rounded-sm">
          {article.category}
        </span>
      </Link>

      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          {/* Metadata */}
          <div className="flex items-center text-[10px] font-sans text-brand-secondary uppercase tracking-wider gap-2 mb-3">
            <span>{article.date}</span>
            <span>&bull;</span>
            <span>{article.readTime}</span>
          </div>

          {/* Title */}
          <Link to={`/article/${article.id}`}>
            <h3 className="font-serif text-xl font-bold tracking-tight text-brand-text group-hover:text-brand-accent transition-colors duration-300 leading-snug mb-3">
              {article.title}
            </h3>
          </Link>

          {/* Description */}
          <p className="font-sans text-sm text-stone-600 line-clamp-3 leading-relaxed mb-4">
            {article.description}
          </p>
        </div>

        {/* Read Link */}
        <div className="pt-2">
          <Link
            to={`/article/${article.id}`}
            className="group/btn inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-brand-text group-hover:text-brand-accent transition-colors duration-300"
          >
            <span>Read story</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
