import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Mail, Loader2, ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setStatus("error");
      setErrorMessage("Email address is required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setErrorMessage("Please provide a valid email address.");
      return;
    }

    // Trigger fake loading state
    setStatus("loading");
    setErrorMessage("");

    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1500);
  };

  return (
    <section
      id="newsletter-section"
      className="max-w-7xl mx-auto px-6 py-16 border-t border-brand-border"
    >
      <div className="bg-brand-text text-brand-background px-6 py-12 md:py-16 md:px-12 rounded-sm relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8">
        
        {/* Subtle grid styling */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#E7E5E4_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Text Area */}
        <div className="max-w-xl relative z-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <Mail className="w-4 h-4 text-brand-accent" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-accent">
              Newsletter Subscription
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-white mb-2 leading-tight">
            Get thoughtful stories every week
          </h2>
          <p className="font-sans text-xs sm:text-sm text-stone-400 leading-relaxed">
            Join 12,000+ readers who receive our curated essays on culture, technology, and minimalist design principles every Sunday morning. No ads.
          </p>
        </div>

        {/* Action Area */}
        <div className="w-full md:w-auto min-w-[280px] md:min-w-[400px] relative z-10">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-stone-800 border border-brand-accent/30 p-5 rounded-sm flex items-start gap-4"
              >
                <div className="p-2 bg-brand-accent/20 text-brand-accent rounded-full shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-white">Thank you for subscribing!</h4>
                  <p className="font-sans text-xs text-stone-400 mt-1">
                    Check your inbox soon. We have sent a welcome story.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-2"
              >
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    disabled={status === "loading"}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    className="flex-1 px-4 py-3 bg-stone-900 border border-stone-800 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent text-white placeholder-stone-500 font-sans text-sm rounded-sm disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="px-6 py-3 bg-brand-accent hover:bg-brand-accentMuted text-white font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 hover:scale-[1.02] rounded-sm shrink-0"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Joining...</span>
                      </>
                    ) : (
                      <>
                        <span>Join</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {/* Error Banner */}
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-400 font-sans mt-1 pl-1"
                  >
                    {errorMessage}
                  </motion.p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
