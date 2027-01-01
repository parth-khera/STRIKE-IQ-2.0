import Link from "next/link";
import { ArrowRight, BarChart2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-charcoal-900 pt-20 pb-24 px-4 sm:px-6 lg:px-8">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-lime-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <span className="inline-block text-xs font-semibold text-lime-400 bg-lime-400/10 border border-lime-400/20 px-3 py-1 rounded-full mb-6 tracking-wider uppercase">
            AI-Powered Cricket Analytics
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white mb-6">
            Smarter Cricket.<br />
            <span className="text-lime-400">Deeper Insights.</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-lg">
            STRIKE-IQ 2.0 uses AI to detect batting shots, classify deliveries, and surface performance intelligence — giving coaches and analysts an unfair edge.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/dashboard" className="flex items-center gap-2 bg-lime-400 text-charcoal-900 font-semibold px-6 py-3 rounded-lg hover:bg-lime-500 transition-colors">
              Explore Dashboard <ArrowRight size={16} />
            </Link>
            <Link href="/analysis" className="flex items-center gap-2 border border-white/20 text-white px-6 py-3 rounded-lg hover:bg-white/5 transition-colors">
              Try AI Analysis
            </Link>
          </div>
        </div>

        {/* Visual placeholder */}
        <div className="relative bg-charcoal-700 border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[320px] gap-4">
          <div className="w-20 h-20 rounded-full bg-lime-400/10 border border-lime-400/20 flex items-center justify-center">
            <BarChart2 size={36} className="text-lime-400" />
          </div>
          <p className="text-white/40 text-sm text-center">Cricket analytics visual — coming soon</p>
          {/* Fake stat pills */}
          <div className="flex gap-3 flex-wrap justify-center mt-2">
            {["Shot Accuracy 87%", "Avg Strike Rate 142", "Wickets Predicted 6"].map((s) => (
              <span key={s} className="text-xs bg-charcoal-600 border border-white/10 text-white/60 px-3 py-1 rounded-full">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
