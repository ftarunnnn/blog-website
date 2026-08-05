import { useEffect, useState, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Share2, Twitter, Facebook, Linkedin, Check } from "lucide-react";
import { articles } from "../data/articles";
import ScrollProgress from "../components/ScrollProgress";
import Newsletter from "../components/Newsletter";
import ArticleCard from "../components/ArticleCard";

interface TocItem {
  id: string;
  text: string;
}

export default function ArticleDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState<string>("");
  const [toc, setToc] = useState<TocItem[]>([]);
  const [processedContent, setProcessedContent] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const articleContentRef = useRef<HTMLDivElement>(null);

  const article = articles.find((a) => a.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Extract headers and assign IDs for TOC
  useEffect(() => {
    if (!article) return;

    // Use DOMParser to inject IDs to h2 tags and extract header text
    const parser = new DOMParser();
    const doc = parser.parseFromString(article.content, "text/html");
    const h2Elements = doc.querySelectorAll("h2");
    
    const tempToc: TocItem[] = [];
    h2Elements.forEach((h2, idx) => {
      const headingId = `section-${idx}`;
      h2.setAttribute("id", headingId);
      tempToc.push({
        id: headingId,
        text: h2.textContent || "",
      });
    });

    setToc(tempToc);
    setProcessedContent(doc.body.innerHTML);
  }, [article]);

  // Set up IntersectionObserver to detect which section is in view
  useEffect(() => {
    if (toc.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // triggers when heading is in upper middle part of viewport
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    toc.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      toc.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el) observer.unobserve(el);
      });
    };
  }, [processedContent, toc]);

  if (!article) {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center font-sans">
        <h2 className="font-serif text-2xl mb-4 text-brand-text">Article Not Found</h2>
        <Link to="/articles" className="text-brand-accent hover:underline">
          Return to archives
        </Link>
      </div>
    );
  }

  // Related articles (same category, excluding current one)
  const relatedArticles = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  const handleShareClick = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTocClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 100; // Account for sticky navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveId(sectionId);
    }
  };

  return (
    <div className="bg-brand-background min-h-screen relative">
      {/* Sticky top reading progress bar */}
      <ScrollProgress />

      <div className="max-w-7xl mx-auto px-6 py-10 md:py-16">
        {/* Back navigation */}
        <button
          onClick={() => navigate(-1)}
          className="group inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-brand-secondary hover:text-brand-text mb-8 md:mb-12 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-200" />
          <span>Back</span>
        </button>

        {/* Article header details */}
        <div className="max-w-3xl mx-auto mb-10 md:mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-accent mb-4 block">
            {article.category}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-text leading-tight mb-6">
            {article.title}
          </h1>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-brand-border">
            {/* Author */}
            <div className="flex items-center gap-3">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="w-10 h-10 rounded-full object-cover border border-brand-border"
              />
              <div>
                <span className="block font-sans text-xs font-semibold text-brand-text">
                  {article.author.name}
                </span>
                <span className="block font-sans text-[10px] text-brand-secondary">
                  {article.author.role}
                </span>
              </div>
            </div>

            {/* Meta */}
            <div className="flex items-center gap-4 text-xs font-sans text-brand-secondary">
              <span>{article.date}</span>
              <span>&bull;</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>

        {/* Cover image */}
        <div className="max-w-5xl mx-auto overflow-hidden aspect-[21/9] bg-stone-100 border border-brand-border rounded-sm mb-12 shadow-sm">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article grid: Sidebars and Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-start">
          
          {/* Left Sidebar: Table of Contents */}
          <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-8 order-2 lg:order-1">
            {toc.length > 0 && (
              <div className="border-t border-brand-border lg:border-t-0 pt-6 lg:pt-0">
                <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-brand-text mb-4">
                  Table of Contents
                </h4>
                <ul className="space-y-3 font-sans text-xs">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleTocClick(e, item.id)}
                        className={`block py-0.5 border-l-2 pl-3 transition-all duration-250 leading-relaxed ${
                          activeId === item.id
                            ? "border-brand-accent text-brand-accent font-semibold"
                            : "border-stone-200 text-brand-secondary hover:text-brand-text hover:border-brand-secondary"
                        }`}
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sharing links */}
            <div className="border-t border-brand-border pt-6">
              <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-brand-text mb-3">
                Share this story
              </h4>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleShareClick}
                  className="p-2 border border-brand-border rounded-full hover:bg-stone-100 hover:text-brand-accent transition-all duration-200 text-brand-secondary relative group"
                  aria-label="Copy link"
                >
                  {copied ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 bg-stone-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none mb-2 whitespace-nowrap">
                    {copied ? "Copied!" : "Copy Link"}
                  </span>
                </button>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 border border-brand-border rounded-full hover:bg-stone-100 hover:text-[#1DA1F2] transition-colors duration-200 text-brand-secondary"
                  aria-label="Share on X"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 border border-brand-border rounded-full hover:bg-stone-100 hover:text-[#1877F2] transition-colors duration-200 text-brand-secondary"
                  aria-label="Share on Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 border border-brand-border rounded-full hover:bg-stone-100 hover:text-[#0A66C2] transition-colors duration-200 text-brand-secondary"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-9 order-1 lg:order-2">
            <div
              ref={articleContentRef}
              className="prose prose-stone max-w-none prose-headings:font-serif prose-headings:font-semibold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:font-sans prose-p:text-stone-700 prose-p:leading-relaxed prose-p:mb-6 prose-blockquote:font-serif prose-blockquote:italic prose-blockquote:border-l-4 prose-blockquote:border-brand-accent prose-blockquote:pl-6 prose-blockquote:my-8 prose-blockquote:text-lg prose-blockquote:text-stone-800"
              dangerouslySetInnerHTML={{ __html: processedContent }}
            />
          </main>

        </div>

        {/* Related Articles section */}
        {relatedArticles.length > 0 && (
          <section className="max-w-5xl mx-auto mt-20 pt-12 border-t border-brand-border">
            <h3 className="font-serif text-2xl font-bold text-brand-text mb-8">Related Stories</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedArticles.map((art, idx) => (
                <ArticleCard key={art.id} article={art} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>

      <Newsletter />
    </div>
  );
}
