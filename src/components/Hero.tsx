import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Article } from "../data/articles";
import { fadeInSlanted } from "../hooks/useScrollReveal";

interface HeroProps {
  article: Article;
}

export default function Hero({ article }: HeroProps) {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-8 pb-16 border-b border-brand-border">
      {/* Header section label */}
      <div className="flex items-center justify-between mb-8 pb-3 border-b border-stone-200">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-text">
          Featured Story
        </span>
        <span className="font-sans text-xs text-brand-secondary">
          {article.date} &bull; {article.readTime}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        {/* Left Side: Article info */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInSlanted}
          className="lg:col-span-6 flex flex-col items-start"
        >
          <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-brand-accent mb-4 px-2 py-0.5 bg-brand-accentLight border border-orange-200/50 rounded">
            {article.category}
          </span>
          
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-text leading-[1.1] mb-6">
            {article.title}
          </h1>
          
          <p className="font-sans text-stone-600 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
            {article.description}
          </p>

          <Link
            to={`/article/${article.id}`}
            className="group inline-flex items-center gap-2.5 font-sans text-sm font-semibold uppercase tracking-wider text-brand-accent hover:text-brand-accentMuted transition-colors duration-200"
          >
            <span>Read the story</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-350 ease-out" />
          </Link>
        </motion.div>

        {/* Right Side: Large Featured Image */}
        <div className="lg:col-span-6 overflow-hidden border border-brand-border bg-stone-100 relative group aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-sm shadow-sm">
          <Link to={`/article/${article.id}`} className="block w-full h-full">
            <motion.div
              initial={{ scale: 1.04, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-[1200ms] ease-[0.16,1,0.3,1]"
              />
            </motion.div>
            
            {/* Absolute overlay for depth */}
            <div className="absolute inset-0 bg-stone-900/[0.02] group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
          </Link>
        </div>
      </div>
    </section>
  );
}
