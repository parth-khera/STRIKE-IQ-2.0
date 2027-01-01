"use client";
import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard, Activity, Users, BarChart2,
  Zap, TrendingUp, Target, Award, ChevronRight,
} from "lucide-react";

const metrics = [
  { label: "Matches Analyzed", value: "248", icon: Activity, delta: "+12 this week" },
  { label: "Shots Detected", value: "14,392", icon: Target, delta: "+1,204 this week" },
  { label: "Players Tracked", value: "87", icon: Users, delta: "+5 this week" },
  { label: "Performance Score", value: "91.4", icon: Award, delta: "+2.1 pts" },
];

const recentMatches = [
  { id: 1, teams: "India vs Australia", date: "12 Jun 2025", shots: 312, score: "94/10" },
  { id: 2, teams: "England vs Pakistan", date: "10 Jun 2025", shots: 287, score: "88/10" },
  { id: 3, teams: "SA vs NZ", date: "8 Jun 2025", shots: 265, score: "79/10" },
  { id: 4, teams: "WI vs SL", date: "6 Jun 2025", shots: 241, score: "72/10" },
];

const players = [
  { name: "Virat Kohli", role: "Batsman", avg: 58.4, sr: 138, shots: 412 },
  { name: "Rohit Sharma", role: "Batsman", avg: 54.1, sr: 145, shots: 389 },
  { name: "Jasprit Bumrah", role: "Bowler", avg: 22.3, sr: 94, shots: 48 },
  { name: "Ben Stokes", role: "All-rounder", avg: 47.8, sr: 131, shots: 298 },
];

const insights = [
  "Virat Kohli's cover drive success rate dropped 8% in the last 3 matches — possible off-stump vulnerability.",
  "Rohit Sharma averages 162 strike rate in powerplay overs this season.",
  "Bumrah's yorker accuracy is at 91% — highest in the dataset.",
];

const navItems = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Activity, label: "Matches" },
  { icon: Users, label: "Players" },
  { icon: BarChart2, label: "Reports" },
  { icon: Zap, label: "AI Insights" },
];

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState("Overview");

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-charcoal-900">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-charcoal-800 border-r border-white/10 py-6 px-3 gap-1 shrink-0">
        <p className="text-xs text-white/30 uppercase tracking-widest px-3 mb-3">Navigation</p>
        {navItems.map(({ icon: Icon, label }) => (
          <button
            key={label}
            onClick={() => setActiveNav(label)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors w-full text-left ${
              activeNav === label
                ? "bg-lime-400/10 text-lime-400 font-medium"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </aside>

      {/* Main */}
      <div className="flex-1 overflow-auto p-6 lg:p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-white/40 text-sm mt-1">Season overview — IPL 2025</p>
          </div>

          {/* Metric cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map(({ label, value, icon: Icon, delta }) => (
              <div key={label} className="bg-charcoal-800 border border-white/10 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-white/40">{label}</span>
                  <Icon size={16} className="text-lime-400" />
                </div>
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-xs text-lime-400 mt-1">{delta}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Matches */}
            <div className="lg:col-span-2 bg-charcoal-800 border border-white/10 rounded-xl p-6">
              <h2 className="font-semibold text-white mb-4">Recent Matches</h2>
              <div className="space-y-3">
                {recentMatches.map((m) => (
                  <div key={m.id} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-white">{m.teams}</p>
                      <p className="text-xs text-white/40 mt-0.5">{m.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-white/70">{m.shots} shots</p>
                      <p className="text-xs text-lime-400">Score: {m.score}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-charcoal-800 border border-lime-400/20 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap size={16} className="text-lime-400" />
                <h2 className="font-semibold text-white">AI Insights</h2>
              </div>
              <div className="space-y-4">
                {insights.map((insight, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />
                    <p className="text-xs text-white/60 leading-relaxed">{insight}</p>
                  </div>
                ))}
              </div>
              <Link href="/analysis" className="mt-6 flex items-center gap-1 text-xs text-lime-400 hover:text-lime-300 font-medium transition-colors">
                Run new analysis <ChevronRight size={12} />
              </Link>
            </div>
          </div>

          {/* Player Statistics */}
          <div className="bg-charcoal-800 border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white">Player Statistics</h2>
              <TrendingUp size={16} className="text-lime-400" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-white/30 text-xs uppercase tracking-wider border-b border-white/10">
                    <th className="text-left pb-3 font-medium">Player</th>
                    <th className="text-left pb-3 font-medium">Role</th>
                    <th className="text-right pb-3 font-medium">Avg</th>
                    <th className="text-right pb-3 font-medium">SR</th>
                    <th className="text-right pb-3 font-medium">Shots</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {players.map((p) => (
                    <tr key={p.name} className="hover:bg-white/2 transition-colors">
                      <td className="py-3 font-medium text-white">{p.name}</td>
                      <td className="py-3 text-white/50">{p.role}</td>
                      <td className="py-3 text-right text-white/70">{p.avg}</td>
                      <td className="py-3 text-right text-lime-400">{p.sr}</td>
                      <td className="py-3 text-right text-white/70">{p.shots}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Chart placeholder */}
          <div className="bg-charcoal-800 border border-white/10 rounded-xl p-6">
            <h2 className="font-semibold text-white mb-4">Shot Distribution Chart</h2>
            <div className="h-48 flex items-center justify-center border border-dashed border-white/10 rounded-lg">
              <div className="text-center">
                <BarChart2 size={32} className="text-white/20 mx-auto mb-2" />
                <p className="text-sm text-white/30">Chart visualisation — coming in Week 3</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
