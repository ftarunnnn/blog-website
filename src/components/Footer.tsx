import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-background border-t border-brand-border py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-brand-border">
        {/* Editorial Info */}
        <div className="md:col-span-6 flex flex-col items-start">
          <Link to="/" className="font-serif text-xl font-bold tracking-tight text-brand-text mb-4">
            THE CHRONICLE
          </Link>
          <p className="font-sans text-xs sm:text-sm text-brand-secondary leading-relaxed max-w-sm">
            A premium independent publishing platform dedicated to deep reviews, slow journalism, and minimalist aesthetic design.
          </p>
        </div>

        {/* Categories navigation */}
        <div className="md:col-span-3 flex flex-col space-y-2">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-brand-text mb-2">
            Categories
          </span>
          {["Design", "Tech", "Culture", "Business"].map((cat) => (
            <Link
              key={cat}
              to={`/articles?category=${cat}`}
              className="font-sans text-xs sm:text-sm text-brand-secondary hover:text-brand-accent transition-colors duration-250"
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* Meta links */}
        <div className="md:col-span-3 flex flex-col space-y-2">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-brand-text mb-2">
            Company
          </span>
          <Link
            to="/about"
            className="font-sans text-xs sm:text-sm text-brand-secondary hover:text-brand-accent transition-colors"
          >
            About The Journal
          </Link>
          <a
            href="mailto:contact@thechronicle.com"
            className="font-sans text-xs sm:text-sm text-brand-secondary hover:text-brand-accent transition-colors"
          >
            Contact Details
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-xs sm:text-sm text-brand-secondary hover:text-brand-accent transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-xs sm:text-sm text-brand-secondary hover:text-brand-accent transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-sans text-xs text-brand-secondary">
          &copy; {currentYear} THE CHRONICLE. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="#" className="font-sans text-[10px] uppercase font-bold tracking-wider text-brand-secondary hover:text-brand-text">
            Privacy Policy
          </a>
          <a href="#" className="font-sans text-[10px] uppercase font-bold tracking-wider text-brand-secondary hover:text-brand-text">
            Terms of Use
          </a>
        </div>
      </div>
    </footer>
  );
}
