"use client";
import { useState } from "react";

export default function DataStorytellingPage() {
  const [description, setDescription] = useState("");
  const [metrics, setMetrics] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!description.trim() && !metrics.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description, metrics }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">📖</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI Data Storytelling
            </h1>
          </div>
          <p className="text-gray-400 text-sm">
            Transform your datasets and metrics into compelling, narrative-driven reports with actionable insights.
          </p>
        </div>

        <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 mb-8 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Dataset Description</label>
            <textarea
              className="w-full h-28 bg-gray-900/80 border border-gray-600 rounded-xl p-4 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              placeholder="Describe your dataset, business context, time period, data sources..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Key Metrics (optional)</label>
            <textarea
              className="w-full h-24 bg-gray-900/80 border border-gray-600 rounded-xl p-4 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none font-mono"
              placeholder="Revenue: $2.4M (+18% QoQ)&#10;Users: 45,230 DAU&#10;Conversion: 3.2%&#10;..."
              value={metrics}
              onChange={(e) => setMetrics(e.target.value)}
            />
          </div>
          <button
            onClick={generate}
            disabled={loading}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all"
          >
            {loading ? "⏳ Crafting Narrative..." : "✨ Generate Narrative Report"}
          </button>
          {error && <p className="text-red-400 text-sm">⚠️ {error}</p>}
        </div>

        {result && (
          <div className="space-y-6">
            {result.title && (
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-purple-300">{result.title}</h2>
              </div>
            )}

            {result.executiveSummary && (
              <div className="bg-purple-950/40 border border-purple-800/50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-purple-300 mb-2">📋 Executive Summary</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{result.executiveSummary}</p>
              </div>
            )}

            {result.narrativeArc && (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-purple-300 mb-4">📖 Narrative Arc</h3>
                <div className="space-y-4">
                  <div className="bg-gray-900/60 rounded-xl p-4">
                    <p className="text-xs text-purple-400 uppercase tracking-wide mb-1">Opening</p>
                    <p className="text-sm text-gray-300">{result.narrativeArc.opening}</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {(result.narrativeArc.risingAction || []).map((p: string, i: number) => (
                      <div key={i} className="bg-gray-900/60 rounded-xl p-3">
                        <p className="text-xs text-purple-400 mb-1">Rising {i + 1}</p>
                        <p className="text-xs text-gray-300">{p}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-yellow-950/30 border border-yellow-700/40 rounded-xl p-4">
                    <p className="text-xs text-yellow-400 uppercase tracking-wide mb-1">⚡ Climax</p>
                    <p className="text-sm text-gray-200">{result.narrativeArc.climax}</p>
                  </div>
                  <div className="bg-green-950/30 border border-green-700/40 rounded-xl p-4">
                    <p className="text-xs text-green-400 uppercase tracking-wide mb-1">✅ Resolution</p>
                    <p className="text-sm text-gray-200">{result.narrativeArc.resolution}</p>
                  </div>
                </div>
              </div>
            )}

            {result.keyFindings && (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-purple-300 mb-4">🔍 Key Findings</h3>
                <div className="space-y-3">
                  {result.keyFindings.map((f: any, i: number) => (
                    <div key={i} className="bg-gray-900/60 rounded-xl p-4 border border-gray-700">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-purple-200">{f.title}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          f.confidence === "high" ? "bg-green-900 text-green-300" :
                          f.confidence === "medium" ? "bg-yellow-900 text-yellow-300" :
                          "bg-red-900 text-red-300"
                        }`}>{f.confidence}</span>
                      </div>
                      <p className="text-xs text-gray-400 mb-1">{f.description}</p>
                      <p className="text-xs text-gray-500 italic">Significance: {f.significance}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.recommendations && (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-purple-300 mb-4">🎯 Recommendations</h3>
                <ol className="space-y-2">
                  {result.recommendations.map((r: string, i: number) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-300">
                      <span className="text-purple-400 font-bold">{i + 1}.</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
