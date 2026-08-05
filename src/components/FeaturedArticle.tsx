import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Article } from "../data/articles";
import { fadeInSlanted } from "../hooks/useScrollReveal";

interface FeaturedArticleProps {
  article: Article;
}

export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <motion.div
      variants={fadeInSlanted}
      className="bg-stone-100/50 border border-brand-border p-6 md:p-8 rounded-sm grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center hover:border-brand-accent transition-colors duration-300 group"
    >
      {/* Article Image */}
      <div className="md:col-span-5 overflow-hidden aspect-[16/10] bg-stone-200 border border-brand-border rounded-sm">
        <Link to={`/article/${article.id}`}>
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-[800ms]"
          />
        </Link>
      </div>

      {/* Article Info */}
      <div className="md:col-span-7 flex flex-col justify-center">
        <div className="flex items-center text-[10px] font-sans font-bold uppercase tracking-wider text-brand-accent mb-2">
          <span>{article.category}</span>
          <span className="mx-2 text-stone-300">&bull;</span>
          <span className="text-brand-secondary">{article.readTime}</span>
        </div>

        <Link to={`/article/${article.id}`}>
          <h3 className="font-serif text-2xl font-semibold tracking-tight text-brand-text group-hover:text-brand-accent transition-colors duration-300 mb-3 leading-snug">
            {article.title}
          </h3>
        </Link>

        <p className="font-sans text-sm text-stone-600 line-clamp-3 leading-relaxed mb-4">
          {article.description}
        </p>

        <Link
          to={`/article/${article.id}`}
          className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-brand-text hover:text-brand-accent transition-colors duration-200"
        >
          <span>Read the Story</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-200" />
        </Link>
      </div>
    </motion.div>
  );
}
