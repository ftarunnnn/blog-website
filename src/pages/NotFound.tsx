import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-brand-background min-h-[75vh] flex flex-col justify-center items-center px-6 text-center font-sans">
      <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-brand-accent mb-2">
        Error 404
      </span>
      <h1 className="font-serif text-5xl sm:text-6xl font-bold tracking-tight text-brand-text mb-4">
        Page Not Found
      </h1>
      <p className="text-stone-600 text-sm sm:text-base max-w-md mb-8 leading-relaxed">
        The story you are searching for might have been archived, renamed, or does not exist. Let's return you to active publications.
      </p>
      <Link
        to="/"
        className="group inline-flex items-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-wider bg-brand-text text-brand-background px-6 py-3.5 hover:bg-brand-accent transition-all duration-300 hover:scale-[1.02] rounded-sm"
      >
        <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-0.5 transition-transform duration-200" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
