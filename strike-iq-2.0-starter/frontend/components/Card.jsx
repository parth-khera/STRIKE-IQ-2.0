import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Card({ title, description, icon: Icon, action, href }) {
  return (
    <div className="bg-charcoal-800 border border-white/10 rounded-xl p-6 flex flex-col gap-4 hover:border-lime-400/30 transition-colors">
      {Icon && (
        <div className="w-10 h-10 rounded-lg bg-lime-400/10 flex items-center justify-center">
          <Icon size={20} className="text-lime-400" />
        </div>
      )}
      <div>
        <h3 className="font-semibold text-white mb-1">{title}</h3>
        <p className="text-sm text-white/50 leading-relaxed">{description}</p>
      </div>
      {action && href && (
        <Link href={href} className="mt-auto flex items-center gap-1 text-sm text-lime-400 hover:text-lime-300 transition-colors font-medium">
          {action} <ArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}
