import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { articles, categories } from "../data/articles";
import { staggerContainer, fadeInSlanted } from "../hooks/useScrollReveal";

export default function Categories() {
  // Get count of articles in each category
  const getCategoryCount = (category: string) => {
    if (category === "All") return articles.length;
    return articles.filter((a) => a.category === category).length;
  };

  // Find a sample image for each category based on articles in it
  const getCategorySampleImage = (category: string) => {
    const matchingArticle = articles.find((a) => a.category === category);
    return matchingArticle
      ? matchingArticle.image
      : "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80";
  };

  const categoriesToDisplay = categories.filter((c) => c !== "All");

  return (
    <div className="bg-brand-background min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-brand-accent mb-2 block">
            Topics
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-brand-text mb-4">
            Browse by Category
          </h1>
          <p className="font-sans text-sm sm:text-base text-brand-secondary leading-relaxed">
            Select a topic to explore specialized articles and critical reviews compiled by our editorial team.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {categoriesToDisplay.map((category, index) => {
            const count = getCategoryCount(category);
            const image = getCategorySampleImage(category);

            return (
              <motion.div
                key={category}
                variants={fadeInSlanted}
                custom={index}
                className="group relative h-72 border border-brand-border overflow-hidden rounded-sm hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-end p-8 bg-stone-900"
              >
                {/* Background Image with Overlay */}
                <img
                  src={image}
                  alt={category}
                  className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:scale-102 group-hover:opacity-30 transition-all duration-500 ease-out"
                />
                
                {/* Dark Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent pointer-events-none" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-brand-accent mb-2">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{count} {count === 1 ? "Article" : "Articles"}</span>
                  </div>
                  
                  <h2 className="font-serif text-3xl font-bold tracking-tight text-white mb-4">
                    {category}
                  </h2>

                  <Link
                    to={`/articles?category=${category}`}
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-white hover:text-brand-accent transition-colors duration-200"
                  >
                    <span>Browse category</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
