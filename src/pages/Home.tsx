import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Flame } from "lucide-react";
import { articles } from "../data/articles";
import Hero from "../components/Hero";
import ArticleCard from "../components/ArticleCard";
import CategoryFilter from "../components/CategoryFilter";
import Newsletter from "../components/Newsletter";
import { staggerContainer, fadeInSlanted } from "../hooks/useScrollReveal";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get featured article
  const featuredArticle = articles.find((a) => a.isFeatured) || articles[0];

  // Get trending articles (excluding featured one if possible, otherwise showing top ones)
  const trendingArticles = articles
    .filter((a) => a.isTrending && a.id !== featuredArticle.id)
    .slice(0, 3);

  // Filter articles for "Latest Articles" section based on selected category (excluding featured)
  const filteredArticles = articles
    .filter((a) => a.id !== featuredArticle.id)
    .filter((a) => selectedCategory === "All" || a.category === selectedCategory);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="bg-brand-background min-h-screen"
    >
      {/* 1. Hero Section (Featured Story) */}
      <Hero article={featuredArticle} />

      {/* 2. Trending Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-b border-brand-border">
        <div className="flex items-center gap-2 mb-8">
          <Flame className="w-5 h-5 text-brand-accent animate-pulse" />
          <h2 className="font-serif text-2xl font-bold text-brand-text">Trending Articles</h2>
        </div>

        <motion.div
          variants={staggerContainer(0.15, 0.1)}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {trendingArticles.map((article, index) => (
            <motion.div
              key={article.id}
              variants={fadeInSlanted}
              custom={index}
              className="group flex flex-col justify-between border-l border-brand-border pl-6 hover:border-brand-accent transition-colors duration-300"
            >
              <div>
                <span className="font-sans text-[10px] uppercase font-bold tracking-wider text-brand-secondary">
                  {article.category}
                </span>
                <Link to={`/article/${article.id}`}>
                  <h3 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-brand-text group-hover:text-brand-accent transition-colors duration-300 leading-snug my-2">
                    {article.title}
                  </h3>
                </Link>
                <p className="font-sans text-xs sm:text-sm text-stone-500 line-clamp-2 leading-relaxed">
                  {article.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] font-sans text-brand-secondary">
                <span>By {article.author.name}</span>
                <Link
                  to={`/article/${article.id}`}
                  className="font-semibold text-brand-accent group-hover:underline flex items-center gap-1"
                >
                  Read &rarr;
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. Latest Articles Section */}
      <section id="latest-articles-section" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-4 border-b border-brand-border">
          <div>
            <h2 className="font-serif text-3xl font-bold text-brand-text mb-2">Latest Articles</h2>
            <p className="font-sans text-xs sm:text-sm text-brand-secondary">
              Browse our recently published insights and analyses.
            </p>
          </div>
          {/* Category Filter Navigation */}
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {filteredArticles.length > 0 ? (
          <motion.div
            variants={staggerContainer(0.1, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredArticles.map((article, index) => (
              <ArticleCard key={article.id} article={article} index={index} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-16 text-brand-secondary font-sans text-sm">
            No articles found in this category. Check back soon.
          </div>
        )}

        {/* Explore all CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/articles"
            className="group inline-flex items-center gap-2 px-6 py-3 border border-brand-text hover:bg-brand-text hover:text-brand-background transition-all duration-300 font-sans text-xs font-semibold uppercase tracking-wider rounded-sm"
          >
            <span>Explore All Articles</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-255" />
          </Link>
        </div>
      </section>

      {/* 4. Newsletter Sign Up */}
      <Newsletter />
    </motion.div>
  );
}
