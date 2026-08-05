import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, ArrowRight } from "lucide-react";
import { articles } from "../data/articles";
import { navSlideDown } from "../hooks/useScrollReveal";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  // Scroll detection to update header styles
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard shortcut to close search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter search results
  const searchResults = searchQuery
    ? articles.filter(
        (article) =>
          article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSearchResultClick = (articleId: string) => {
    setIsSearchOpen(false);
    setSearchQuery("");
    navigate(`/article/${articleId}`);
  };

  const navLinks = [
    { path: "/", label: "Explore" },
    { path: "/articles", label: "Articles" },
    { path: "/categories", label: "Categories" },
    { path: "/about", label: "About" },
  ];

  return (
    <>
      <motion.header
        initial="hidden"
        animate="visible"
        variants={navSlideDown}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF9F6]/95 backdrop-blur-md border-b border-brand-border py-4 shadow-sm"
            : "bg-[#FAF9F6] border-b border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-serif text-2xl font-bold tracking-tight text-brand-text flex items-center gap-2 select-none group"
          >
            THE <span className="text-brand-accent group-hover:text-brand-accentMuted transition-colors duration-200">CHRONICLE</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative py-1 font-sans text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
                    isActive ? "text-brand-text" : "text-brand-secondary hover:text-brand-text"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-brand-text hover:text-brand-accent transition-colors duration-200 rounded-full hover:bg-stone-100"
              aria-label="Search articles"
              id="search-btn"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Subscribe Action */}
            <button
              onClick={() => {
                const newsletterSection = document.getElementById("newsletter-section");
                if (newsletterSection) {
                  newsletterSection.scrollIntoView({ behavior: "smooth" });
                } else {
                  navigate("/#newsletter-section");
                  setTimeout(() => {
                    document.getElementById("newsletter-section")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }
              }}
              className="hidden sm:inline-block font-sans text-xs font-semibold uppercase tracking-wider bg-brand-text text-brand-background px-5 py-2.5 hover:bg-brand-accent hover:text-white transition-all duration-300 hover:scale-[1.02] border border-brand-text hover:border-brand-accent"
            >
              Subscribe
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-brand-text hover:text-brand-accent transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden w-full border-t border-brand-border bg-[#FAF9F6] overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col space-y-5">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `text-lg font-serif font-medium tracking-wide border-b border-stone-100 pb-2 flex justify-between items-center ${
                        isActive ? "text-brand-accent font-semibold" : "text-brand-text"
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-50" />
                  </NavLink>
                ))}
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    const newsletterSection = document.getElementById("newsletter-section");
                    if (newsletterSection) {
                      newsletterSection.scrollIntoView({ behavior: "smooth" });
                    } else {
                      navigate("/#newsletter-section");
                      setTimeout(() => {
                        document.getElementById("newsletter-section")?.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                    }
                  }}
                  className="w-full text-center font-sans text-sm font-semibold uppercase tracking-wider bg-brand-text text-brand-background py-3.5 hover:bg-brand-accent transition-colors duration-300"
                >
                  Subscribe
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Animated Search Panel */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex justify-center items-start pt-16 md:pt-28 px-4"
          >
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-brand-background w-full max-w-2xl border border-brand-border shadow-2xl p-6 md:p-8 rounded-lg max-h-[80vh] flex flex-col"
            >
              <div className="flex justify-between items-center border-b border-brand-border pb-4 mb-4">
                <h3 className="font-serif text-lg font-semibold text-brand-text">Search Articles</h3>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1.5 hover:bg-stone-100 rounded-full text-brand-secondary hover:text-brand-text transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-secondary" />
                <input
                  type="text"
                  placeholder="Type titles, summaries, or categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-stone-50 border border-brand-border text-brand-text focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent font-sans transition-all duration-200"
                  autoFocus
                />
              </div>

              {/* Search Results */}
              <div className="overflow-y-auto flex-1 divide-y divide-brand-border">
                {searchQuery ? (
                  searchResults.length > 0 ? (
                    searchResults.map((article) => (
                      <button
                        key={article.id}
                        onClick={() => handleSearchResultClick(article.id)}
                        className="w-full text-left py-4 hover:bg-stone-50/50 px-2 transition-colors duration-150 flex items-start space-x-4"
                      >
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-16 h-16 object-cover bg-stone-100 border border-brand-border rounded"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-brand-accent">
                              {article.category}
                            </span>
                            <span className="text-[10px] text-brand-secondary">&bull;</span>
                            <span className="text-[10px] text-brand-secondary">
                              {article.readTime}
                            </span>
                          </div>
                          <h4 className="font-serif text-sm font-semibold text-brand-text mb-1 hover:text-brand-accent transition-colors duration-150">
                            {article.title}
                          </h4>
                          <p className="font-sans text-xs text-brand-secondary line-clamp-1">
                            {article.description}
                          </p>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="text-center py-8 text-brand-secondary font-sans text-sm">
                      No articles found for "{searchQuery}"
                    </div>
                  )
                ) : (
                  <div className="py-6 text-center text-brand-secondary font-sans text-sm">
                    <p className="mb-2">Try searching for:</p>
                    <div className="flex justify-center gap-2 flex-wrap">
                      {["Design", "Focus", "Calm Technology", "Creator Economy"].map((term) => (
                        <button
                          key={term}
                          onClick={() => setSearchQuery(term)}
                          className="px-3 py-1 bg-stone-100 hover:bg-stone-200 text-brand-text rounded-full text-xs transition-colors duration-150"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
