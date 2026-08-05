import { motion } from "framer-motion";
import { Mail, Shield, BookOpen, PenTool } from "lucide-react";
import { fadeInSlanted, staggerContainer } from "../hooks/useScrollReveal";

export default function About() {
  const values = [
    {
      icon: <BookOpen className="w-6 h-6 text-brand-accent" />,
      title: "Context over Reaction",
      description:
        "We reject the 24-hour cycle of outrage and flash news. Our essays place current cultural and technological movements in their historical and social context.",
    },
    {
      icon: <PenTool className="w-6 h-6 text-brand-accent" />,
      title: "Writer Autonomy",
      description:
        "By avoiding banner ads and click-driven algorithms, our writers are funded directly by subscription revenues. This keeps their inquiry clean and independent.",
    },
    {
      icon: <Shield className="w-6 h-6 text-brand-accent" />,
      title: "Tactile Digital Design",
      description:
        "We design digital spaces that respect the reader's focus. Our site is a quiet library, not a billboard. We prioritize clear layout, print-like borders, and typography.",
    },
  ];

  return (
    <div className="bg-brand-background min-h-screen py-16 sm:py-20 font-sans">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Editorial Masthead */}
        <div className="border-b border-brand-border pb-10 mb-12 text-center lg:text-left">
          <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-brand-accent mb-2 block">
            About the Platform
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-text mb-6 leading-tight">
            A Return to Slow, Quality Journalism.
          </h1>
          <p className="font-sans text-stone-600 text-base sm:text-lg leading-relaxed max-w-2xl">
            THE CHRONICLE is an independent digital journal focused on long-form essays, design criticism, and cultural analyses. Established in 2026, we aim to rebuild the focus and deep attention lost in the age of infinite scrolls.
          </p>
        </div>

        {/* Narrative Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-16">
          <div className="md:col-span-5">
            <h3 className="font-serif text-xl font-bold text-brand-text mb-4">
              Our Editorial Philosophy
            </h3>
            <p className="font-sans text-xs text-brand-secondary uppercase tracking-wider mb-2">
              ESTABLISHED 2026
            </p>
            <p className="font-sans text-xs text-brand-secondary uppercase tracking-wider">
              100% AD-FREE & INDEPENDENT
            </p>
          </div>
          
          <div className="md:col-span-7 space-y-6 text-stone-700 text-sm sm:text-base leading-relaxed">
            <p>
              We believe that how content is consumed is just as important as what is being said. In our design, we draw inspiration from classical print layout, high-end magazines, and archival prints. Every page is crafted with strict margins, minimal animations, and intentional space.
            </p>
            <p>
              By subscribing, our readers fund research, long investigative pieces, and essays that take weeks, sometimes months, to compose. We believe in paying writers fairly and allowing them the liberty to follow deep stories wherever they lead.
            </p>
          </div>
        </div>

        {/* Core Values grid */}
        <div className="border-t border-brand-border pt-12 mb-16">
          <h3 className="font-serif text-2xl font-bold text-brand-text mb-8 text-center">
            Our Core Principles
          </h3>
          
          <motion.div
            variants={staggerContainer(0.15, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                variants={fadeInSlanted}
                className="bg-stone-50 border border-brand-border p-6 rounded-sm flex flex-col items-start"
              >
                <div className="mb-4">{val.icon}</div>
                <h4 className="font-serif text-lg font-semibold text-brand-text mb-2">
                  {val.title}
                </h4>
                <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Contact Banner */}
        <div className="bg-brand-text text-brand-background p-8 rounded-sm text-center">
          <h3 className="font-serif text-2xl font-bold text-white mb-2">Have a story in mind?</h3>
          <p className="font-sans text-xs sm:text-sm text-stone-400 mb-6 max-w-md mx-auto">
            We are always looking for fresh perspectives on technology, aesthetic principles, and modern lifestyle.
          </p>
          <a
            href="mailto:pitches@thechronicle.com"
            className="inline-flex items-center gap-2 px-5 py-3 bg-brand-accent hover:bg-brand-accentMuted text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:scale-[1.02] rounded-sm"
          >
            <Mail className="w-4 h-4" />
            <span>Pitch our Editors</span>
          </a>
        </div>

      </div>
    </div>
  );
}
