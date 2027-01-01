import Hero from "@/components/Hero";
import Card from "@/components/Card";
import { Crosshair, Users, Brain, CheckCircle } from "lucide-react";

const features = [
  {
    icon: Crosshair,
    title: "AI Shot Detection",
    description: "Automatically identify and classify batting shots — cover drive, pull, sweep, and 12 more — from images and video frames.",
    action: "Try it",
    href: "/analysis",
  },
  {
    icon: Users,
    title: "Player Analytics",
    description: "Track individual player performance metrics, shot tendencies, weak zones, and improvement trends over time.",
    action: "View dashboard",
    href: "/dashboard",
  },
  {
    icon: Brain,
    title: "Match Intelligence",
    description: "Get AI-generated match summaries, delivery classifications, and tactical insights to inform coaching decisions.",
    action: "Explore",
    href: "/dashboard",
  },
];

const steps = [
  { step: "01", title: "Upload footage", desc: "Upload match images or select video frames from your library." },
  { step: "02", title: "Run AI analysis", desc: "Our model detects shots, classifies deliveries, and scores performance." },
  { step: "03", title: "Review insights", desc: "Explore interactive dashboards, player reports, and AI recommendations." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Features */}
      <section className="bg-charcoal-900 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Everything you need to analyse cricket</h2>
            <p className="text-white/50 max-w-xl mx-auto">Three core intelligence modules, built for coaches, analysts, and performance teams.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-charcoal-800 py-20 px-4 sm:px-6 lg:px-8 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">How It Works</h2>
            <p className="text-white/50">Three steps from raw footage to actionable intelligence.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col gap-3">
                <span className="text-4xl font-bold text-lime-400/30">{step}</span>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-lime-400 shrink-0" />
                  <h3 className="font-semibold text-white">{title}</h3>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
