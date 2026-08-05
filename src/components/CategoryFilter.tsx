import { motion } from "framer-motion";
import { categories } from "../data/articles";

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none select-none">
      {categories.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className="relative px-5 py-2 font-sans text-xs font-semibold uppercase tracking-wider transition-colors duration-200 focus:outline-none"
          >
            {/* Background pill animation */}
            {isSelected && (
              <motion.span
                layoutId="activeCategoryBg"
                className="absolute inset-0 bg-brand-accent rounded-sm border border-brand-accent"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
            
            <span
              className={`relative z-10 transition-colors duration-200 ${
                isSelected ? "text-[#FAF9F6]" : "text-brand-secondary hover:text-brand-text"
              }`}
            >
              {category}
            </span>

            {/* Inactive outline */}
            {!isSelected && (
              <span className="absolute inset-0 border border-brand-border rounded-sm hover:border-brand-secondary transition-colors duration-200 pointer-events-none" />
            )}
          </button>
        );
      })}
    </div>
  );
}
