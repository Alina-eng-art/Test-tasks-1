"use client";

import { useState } from "react";
import {
  Zap, Mail, Copy, Check, RefreshCw, Loader2,
  ChevronDown, AlertCircle
} from "lucide-react";
import type { EmailTone, EmailLength, GenerateEmailResponse } from "@/types";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

const TONES: { value: EmailTone; label: string; emoji: string }[] = [
  { value: "professional", label: "Professional", emoji: "💼" },
  { value: "friendly",     label: "Friendly",     emoji: "😊" },
  { value: "formal",       label: "Formal",       emoji: "🎩" },
  { value: "casual",       label: "Casual",       emoji: "👋" },
  { value: "persuasive",   label: "Persuasive",   emoji: "🎯" },
];

const LENGTHS: { value: EmailLength; label: string; desc: string }[] = [
  { value: "short",  label: "Short",  desc: "100–150 words" },
  { value: "medium", label: "Medium", desc: "200–300 words" },
  { value: "long",   label: "Long",   desc: "400–500 words" },
];

export default function EmailGenerator() {
  const [topic, setTopic]           = useState("");
  const [tone, setTone]             = useState<EmailTone>("professional");
  const [length, setLength]         = useState<EmailLength>("medium");
  const [context, setContext]       = useState("");
  const [showContext, setShowContext] = useState(false);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState("");
  const [result, setResult]         = useState<GenerateEmailResponse | null>(null);
  const [copied, setCopied]         = useState<"subject" | "body" | "all" | null>(null);

  async function handleGenerate() {
    if (!topic.trim()) {
      setError("Please enter an email topic");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, tone, length, additionalContext: context }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Generation failed");
      }

      const data: GenerateEmailResponse = await res.json();
      setResult(data);
      toast.success("Email generated!");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  async function copyToClipboard(text: string, type: "subject" | "body" | "all") {
    await navigator.clipboard.writeText(text);
    setCopied(type);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(null), 2000);
  }

  const fullEmail = result ? `Subject: ${result.subject}\n\n${result.body}` : "";

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* ── Left: Form ── */}
      <div className="card p-6 space-y-5">
        <h2 className="font-semibold text-lg flex items-center gap-2">
          <Zap className="w-5 h-5 text-brand-400" />
          Generate Email
        </h2>

        {/* Topic */}
        <div>
          <label className="label" htmlFor="topic">
            What's this email about? <span className="text-red-400">*</span>
          </label>
          <textarea
            id="topic"
            rows={3}
            maxLength={500}
            value={topic}
            onChange={(e) => { setTopic(e.target.value); setError(""); }}
            className="input-field resize-none"
            placeholder="e.g. Follow up on product demo, ask for a meeting, announce Q4 results…"
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-red-400">{error && error.includes("topic") ? error : ""}</span>
            <span className="text-xs text-white/30">{topic.length}/500</span>
          </div>
        </div>

        {/* Tone */}
        <div>
          <label className="label">Tone</label>
          <div className="flex flex-wrap gap-2">
            {TONES.map(({ value, label, emoji }) => (
              <button
                key={value}
                onClick={() => setTone(value)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200",
                  tone === value
                    ? "bg-brand-500/20 border-brand-500/50 text-brand-300"
                    : "bg-surface border-surface-border text-white/60 hover:text-white hover:border-white/20"
                )}
              >
                <span>{emoji}</span>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Length */}
        <div>
          <label className="label">Length</label>
          <div className="grid grid-cols-3 gap-2">
            {LENGTHS.map(({ value, label, desc }) => (
              <button
                key={value}
                onClick={() => setLength(value)}
                className={cn(
                  "flex flex-col items-center px-3 py-3 rounded-xl border text-center transition-all duration-200",
                  length === value
                    ? "bg-brand-500/20 border-brand-500/50 text-brand-300"
                    : "bg-surface border-surface-border text-white/60 hover:text-white hover:border-white/20"
                )}
              >
                <span className="font-semibold text-sm">{label}</span>
                <span className="text-xs opacity-60 mt-0.5">{desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Additional context (collapsible) */}
        <div>
          <button
            onClick={() => setShowContext(!showContext)}
            className="flex items-center gap-1.5 text-sm text-white/40 hover:text-white/70 transition-colors"
          >
            <ChevronDown className={cn("w-4 h-4 transition-transform", showContext && "rotate-180")} />
            Additional context (optional)
          </button>
          {showContext && (
            <textarea
              rows={2}
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="input-field resize-none mt-2 text-sm"
              placeholder="Recipient name, company, specific details to include…"
            />
          )}
        </div>

        {/* Error */}
        {error && !error.includes("topic") && (
          <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/20 text-red-300 text-sm rounded-xl px-4 py-3">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            {error}
          </div>
        )}

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !topic.trim()}
          className="btn-primary w-full flex items-center justify-center gap-2 py-3.5"
        >
          {loading ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Generating…</>
          ) : (
            <><Zap className="w-4 h-4" /> Generate Email</>
          )}
        </button>
      </div>

      {/* ── Right: Result ── */}
      <div className="card p-6 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <Mail className="w-5 h-5 text-brand-400" />
            Result
          </h2>
          {result && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/30">{result.wordCount} words</span>
              <button
                onClick={() => copyToClipboard(fullEmail, "all")}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-brand-500/20 text-brand-300 hover:bg-brand-500/30 rounded-lg transition-colors"
              >
                {copied === "all" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                Copy all
              </button>
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="p-1.5 text-white/40 hover:text-white hover:bg-surface-border rounded-lg transition-colors"
                title="Regenerate"
              >
                <RefreshCw className={cn("w-3.5 h-3.5", loading && "animate-spin")} />
              </button>
            </div>
          )}
        </div>

        {/* Empty state */}
        {!result && !loading && (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <div className="w-16 h-16 rounded-2xl bg-surface border border-surface-border flex items-center justify-center mb-4">
              <Mail className="w-8 h-8 text-white/20" />
            </div>
            <p className="text-white/40 text-sm max-w-xs">
              Fill in the topic and click Generate to create your email
            </p>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="flex-1 space-y-3 animate-pulse">
            <div className="h-4 bg-surface-border rounded shimmer" />
            <div className="h-4 bg-surface-border rounded shimmer w-3/4" />
            <div className="h-px bg-surface-border my-4" />
            <div className="space-y-2">
              {[1,0.9,0.95,0.85,0.7,0.8,0.9].map((w, i) => (
                <div key={i} className="h-3 bg-surface-border rounded shimmer" style={{ width: `${w * 100}%` }} />
              ))}
            </div>
          </div>
        )}

        {/* Result content */}
        {result && !loading && (
          <div className="flex-1 flex flex-col gap-4 animate-fade-in">
            {/* Subject */}
            <div className="bg-surface rounded-xl p-4 border border-surface-border">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-white/40 uppercase tracking-wider">Subject</span>
                <button
                  onClick={() => copyToClipboard(result.subject, "subject")}
                  className="text-white/30 hover:text-white/70 transition-colors"
                >
                  {copied === "subject" ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <p className="text-sm font-medium">{result.subject}</p>
            </div>

            {/* Body */}
            <div className="bg-surface rounded-xl p-4 border border-surface-border flex-1">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-white/40 uppercase tracking-wider">Body</span>
                <button
                  onClick={() => copyToClipboard(result.body, "body")}
                  className="text-white/30 hover:text-white/70 transition-colors"
                >
                  {copied === "body" ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <pre className="text-sm text-white/70 whitespace-pre-wrap font-sans leading-relaxed">
                {result.body}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
