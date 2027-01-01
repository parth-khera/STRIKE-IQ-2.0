"use client";
import { useState } from "react";
import { Upload, Play, CheckSquare, Square, ChevronDown, Zap, FileImage } from "lucide-react";

const analysisOptions = [
  { id: "shot", label: "Shot Detection", desc: "Identify and classify batting shots" },
  { id: "delivery", label: "Delivery Classification", desc: "Classify bowling deliveries by type" },
  { id: "performance", label: "Player Performance", desc: "Score and rank player performance" },
];

const players = ["Virat Kohli", "Rohit Sharma", "Ben Stokes", "Babar Azam", "Steve Smith"];
const matches = ["India vs Australia — 12 Jun 2025", "England vs Pakistan — 10 Jun 2025", "SA vs NZ — 8 Jun 2025"];

export default function AnalysisPage() {
  const [selected, setSelected] = useState(["shot"]);
  const [file, setFile] = useState(null);
  const [ran, setRan] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggle = (id) =>
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer?.files?.[0] || e.target.files?.[0];
    if (f) setFile(f);
  };

  const handleRun = () => {
    if (!file && !ran) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setRan(true); }, 1800);
  };

  return (
    <div className="bg-charcoal-900 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white">AI Analysis</h1>
          <p className="text-white/40 text-sm mt-1">Upload footage, configure options, and run the analysis engine.</p>
        </div>

        {/* Upload */}
        <div className="bg-charcoal-800 border border-white/10 rounded-xl p-6">
          <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
            <FileImage size={16} className="text-lime-400" /> Upload Media
          </h2>
          <label
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="flex flex-col items-center justify-center border-2 border-dashed border-white/15 rounded-xl p-10 cursor-pointer hover:border-lime-400/40 transition-colors"
          >
            <Upload size={32} className="text-white/30 mb-3" />
            {file ? (
              <p className="text-sm text-lime-400 font-medium">{file.name}</p>
            ) : (
              <>
                <p className="text-sm text-white/60 font-medium">Drag & drop or click to upload</p>
                <p className="text-xs text-white/30 mt-1">Supports JPG, PNG, MP4 — max 50 MB</p>
              </>
            )}
            <input type="file" accept="image/*,video/mp4" className="hidden" onChange={handleDrop} />
          </label>
        </div>

        {/* Selection */}
        <div className="grid sm:grid-cols-2 gap-6">
          {/* Player */}
          <div className="bg-charcoal-800 border border-white/10 rounded-xl p-6">
            <h2 className="font-semibold text-white mb-3">Select Player</h2>
            <div className="relative">
              <select className="w-full bg-charcoal-700 border border-white/10 text-white/70 text-sm rounded-lg px-4 py-2.5 appearance-none focus:outline-none focus:border-lime-400/50">
                <option value="">— Choose player —</option>
                {players.map((p) => <option key={p}>{p}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
            </div>
          </div>

          {/* Match */}
          <div className="bg-charcoal-800 border border-white/10 rounded-xl p-6">
            <h2 className="font-semibold text-white mb-3">Select Match</h2>
            <div className="relative">
              <select className="w-full bg-charcoal-700 border border-white/10 text-white/70 text-sm rounded-lg px-4 py-2.5 appearance-none focus:outline-none focus:border-lime-400/50">
                <option value="">— Choose match —</option>
                {matches.map((m) => <option key={m}>{m}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Analysis options */}
        <div className="bg-charcoal-800 border border-white/10 rounded-xl p-6">
          <h2 className="font-semibold text-white mb-4">Analysis Options</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {analysisOptions.map(({ id, label, desc }) => {
              const active = selected.includes(id);
              return (
                <button
                  key={id}
                  onClick={() => toggle(id)}
                  className={`flex flex-col gap-2 p-4 rounded-xl border text-left transition-colors ${
                    active ? "border-lime-400/40 bg-lime-400/5" : "border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {active ? <CheckSquare size={16} className="text-lime-400" /> : <Square size={16} className="text-white/30" />}
                    <span className={`text-sm font-medium ${active ? "text-lime-400" : "text-white/70"}`}>{label}</span>
                  </div>
                  <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Run button */}
        <button
          onClick={handleRun}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-lime-400 text-charcoal-900 font-semibold py-3 rounded-xl hover:bg-lime-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Running Analysis…
            </span>
          ) : (
            <><Play size={16} /> Start Analysis</>
          )}
        </button>

        {/* Results placeholder */}
        {ran && (
          <div className="bg-charcoal-800 border border-lime-400/20 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <Zap size={16} className="text-lime-400" />
              <h2 className="font-semibold text-white">Analysis Results</h2>
              <span className="ml-auto text-xs bg-lime-400/10 text-lime-400 border border-lime-400/20 px-2 py-0.5 rounded-full">Demo</span>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {[
                { label: "Shots Detected", value: "34" },
                { label: "Top Shot", value: "Cover Drive" },
                { label: "Confidence", value: "92.4%" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-charcoal-700 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-lime-400">{value}</p>
                  <p className="text-xs text-white/40 mt-1">{label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {[
                ["Cover Drive", "12 detections", "94%"],
                ["Pull Shot", "8 detections", "89%"],
                ["Sweep", "6 detections", "87%"],
                ["Straight Drive", "5 detections", "91%"],
                ["Cut Shot", "3 detections", "85%"],
              ].map(([shot, count, conf]) => (
                <div key={shot} className="flex items-center justify-between text-sm py-2 border-b border-white/5 last:border-0">
                  <span className="text-white/80">{shot}</span>
                  <span className="text-white/40">{count}</span>
                  <span className="text-lime-400 font-medium">{conf}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
