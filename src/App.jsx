import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { BANK, CATEGORIES, DIFFICULTIES } from "./questions/index.js";
import { CHALLENGES } from "./coding_challenges/index.js";

// ══════════════════════════════════════════════════════════
// CONSTANTS
// ══════════════════════════════════════════════════════════
const DIFF_META = {
  easy:      { label: "Easy",       color: "#34D399", glow: "rgba(52,211,153,0.3)",  bg: "rgba(52,211,153,0.08)",  border: "rgba(52,211,153,0.25)" },
  medium:    { label: "Medium",     color: "#FBBF24", glow: "rgba(251,191,36,0.3)",  bg: "rgba(251,191,36,0.08)",  border: "rgba(251,191,36,0.25)" },
  hard:      { label: "Hard",       color: "#F87171", glow: "rgba(248,113,113,0.3)", bg: "rgba(248,113,113,0.08)", border: "rgba(248,113,113,0.25)" },
  superhard: { label: "Super Hard", color: "#A78BFA", glow: "rgba(167,139,250,0.3)", bg: "rgba(167,139,250,0.08)", border: "rgba(167,139,250,0.25)" },
};
const LANG_META = {
  javascript: { label: "JS",     color: "#F0DB4F", bg: "rgba(240,219,79,0.12)" },
  python:     { label: "Python", color: "#4B8BBE", bg: "rgba(75,139,190,0.12)" },
  java:       { label: "Java",   color: "#F89820", bg: "rgba(248,152,32,0.12)" },
  c:          { label: "C",      color: "#A8B9CC", bg: "rgba(168,185,204,0.12)" },
  cpp:        { label: "C++",    color: "#659AD2", bg: "rgba(101,154,210,0.12)" },
};
const TOPIC_ICONS = {
  "Arrays & Hashing":"⚡","Linked Lists":"🔗","Sorting":"↕️","Trees":"🌳",
  "Graphs":"🕸️","Dynamic Programming":"💎","Complexity":"📊","Bit Manipulation":"⊕",
  "Stacks & Queues":"📦","Strings":"📝",
};
const CATEGORY_COLORS = ["#4D9EFF","#A78BFA","#34D399","#FBBF24","#F87171","#22D3EE","#F472B6","#FB923C","#818CF8","#2DD4BF"];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ══════════════════════════════════════════════════════════
// BACKGROUND — animated grid + orbs
// ══════════════════════════════════════════════════════════
function Background() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {/* Grid */}
      <div style={{
        position: "absolute", inset: "-40px",
        backgroundImage: `
          linear-gradient(rgba(77,158,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(77,158,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
        animation: "gridMove 8s linear infinite",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
      }} />
      {/* Glow orbs */}
      {[
        { x:"15%", y:"20%", c:"rgba(77,158,255,0.12)",  s:500, d:0 },
        { x:"80%", y:"15%", c:"rgba(167,139,250,0.10)", s:400, d:2 },
        { x:"60%", y:"75%", c:"rgba(52,211,153,0.08)",  s:350, d:4 },
        { x:"20%", y:"70%", c:"rgba(248,113,113,0.07)", s:300, d:1 },
      ].map((o, i) => (
        <div key={i} style={{
          position: "absolute", left: o.x, top: o.y,
          width: o.s, height: o.s,
          background: `radial-gradient(circle, ${o.c}, transparent 70%)`,
          transform: "translate(-50%,-50%)",
          animation: `float ${6 + o.d}s ease-in-out infinite`,
          animationDelay: `${o.d}s`,
        }} />
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// DIFF BADGE
// ══════════════════════════════════════════════════════════
function DiffBadge({ diff, size = "sm" }) {
  const m = DIFF_META[diff] || DIFF_META.easy;
  const p = size === "sm" ? "2px 9px" : "4px 12px";
  const fs = size === "sm" ? 10 : 11;
  return (
    <span className="pill" style={{ color: m.color, background: m.bg, border: `1px solid ${m.border}`, padding: p, fontSize: fs }}>
      {m.label}
    </span>
  );
}

// ══════════════════════════════════════════════════════════
// LANG TAB
// ══════════════════════════════════════════════════════════
function LangTab({ lang, active, onClick }) {
  const m = LANG_META[lang];
  return (
    <button onClick={onClick} style={{
      padding: "6px 14px", borderRadius: 8, border: "none",
      background: active ? m.bg : "transparent",
      color: active ? m.color : "rgba(255,255,255,0.35)",
      fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace",
      cursor: "pointer", transition: "all 0.15s",
      boxShadow: active ? `0 0 12px ${m.color}30` : "none",
    }}>
      {m.label}
    </button>
  );
}

// ══════════════════════════════════════════════════════════
// GLASSMORPHIC CARD
// ══════════════════════════════════════════════════════════
function Card({ children, style = {}, glow, onClick, hover = true }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: hovered ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered && glow ? glow + "60" : "rgba(255,255,255,0.08)"}`,
        borderRadius: 16,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: hovered && glow ? `0 0 30px ${glow}30, inset 0 1px 0 rgba(255,255,255,0.06)` : "inset 0 1px 0 rgba(255,255,255,0.04)",
        transition: "all 0.25s cubic-bezier(.22,.68,0,1.2)",
        cursor: onClick ? "pointer" : "default",
        transform: hovered && onClick ? "translateY(-2px) scale(1.005)" : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// NEON BUTTON
// ══════════════════════════════════════════════════════════
function NeonBtn({ children, onClick, color = "#4D9EFF", style = {}, size = "md" }) {
  const pad = size === "lg" ? "14px 28px" : size === "sm" ? "7px 14px" : "10px 20px";
  const fs  = size === "lg" ? 15 : size === "sm" ? 12 : 13;
  return (
    <button onClick={onClick} className="btn-neon" style={{
      background: `linear-gradient(135deg, ${color}22, ${color}11)`,
      border: `1px solid ${color}50`,
      color,
      padding: pad, fontSize: fs,
      boxShadow: `0 0 20px ${color}20`,
      ...style,
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 30px ${color}50`; e.currentTarget.style.borderColor = color; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 0 20px ${color}20`; e.currentTarget.style.borderColor = `${color}50`; }}
    >
      {children}
    </button>
  );
}

// ══════════════════════════════════════════════════════════
// QUESTION CARD
// ══════════════════════════════════════════════════════════
function QuestionCard({ question, index, selected, onSelect, revealed, animDelay = 0 }) {
  const m = DIFF_META[question.diff] || DIFF_META.easy;
  const catColor = CATEGORY_COLORS[CATEGORIES.indexOf(question.cat) % CATEGORY_COLORS.length];

  return (
    <div className="fade-up" style={{
      animation: `fadeUp 0.35s cubic-bezier(.22,.68,0,1.2) ${animDelay}ms both`,
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 14,
      overflow: "hidden",
    }}>
      {/* Color accent bar */}
      <div style={{ height: 2, background: `linear-gradient(90deg, ${m.color}, transparent)` }} />

      <div style={{ padding: "18px 20px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
            color: catColor, background: `${catColor}15`,
            border: `1px solid ${catColor}30`,
            padding: "2px 8px", borderRadius: 6, letterSpacing: 0.5,
          }}>
            {TOPIC_ICONS[question.cat] || "●"} {question.cat}
          </span>
          <DiffBadge diff={question.diff} />
          <span style={{ marginLeft: "auto", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.2)" }}>
            #{String(index + 1).padStart(3, "0")}
          </span>
        </div>

        {/* Question text */}
        <p style={{
          fontSize: 15, fontWeight: 500, color: "rgba(240,240,255,0.9)",
          lineHeight: 1.65, marginBottom: 16,
          fontFamily: /[=\[\](){};]/.test(question.q) ? "'JetBrains Mono', monospace" : "inherit",
          fontSize: /[=\[\](){};]/.test(question.q) ? 13 : 15,
        }}>
          {question.q}
        </p>

        {/* Options */}
        <div style={{ display: "grid", gap: 7 }}>
          {question.opts.map((opt, i) => {
            const isCorrect  = i === question.a;
            const isSelected = selected === i;
            let bg = "rgba(255,255,255,0.03)", border = "rgba(255,255,255,0.08)", color = "rgba(240,240,255,0.75)", icon = null;

            if (revealed) {
              if (isCorrect) {
                bg = "rgba(52,211,153,0.1)"; border = "rgba(52,211,153,0.4)"; color = "#34D399";
                icon = <span style={{ color: "#34D399" }}>✓</span>;
              } else if (isSelected) {
                bg = "rgba(248,113,113,0.1)"; border = "rgba(248,113,113,0.4)"; color = "#F87171";
                icon = <span style={{ color: "#F87171" }}>✗</span>;
              }
            } else if (isSelected) {
              bg = "rgba(77,158,255,0.1)"; border = "rgba(77,158,255,0.5)"; color = "#4D9EFF";
            }

            return (
              <button key={i} onClick={() => !revealed && onSelect(i)} disabled={revealed} style={{
                textAlign: "left", padding: "10px 14px", borderRadius: 9,
                border: `1px solid ${border}`, background: bg, color,
                fontSize: 13.5, display: "flex", alignItems: "center", gap: 10,
                transition: "all 0.15s",
                cursor: revealed ? "default" : "pointer",
              }}
                onMouseEnter={e => { if (!revealed && !isSelected) { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; } }}
                onMouseLeave={e => { if (!revealed && !isSelected) { e.currentTarget.style.background = bg; e.currentTarget.style.borderColor = border; } }}
              >
                <span style={{
                  width: 22, height: 22, flexShrink: 0, borderRadius: 6,
                  border: `1px solid ${border}`, display: "grid", placeItems: "center",
                  fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: color + "99",
                }}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span style={{ flex: 1 }}>{opt}</span>
                {icon}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {revealed && (
          <div className="fade-in" style={{
            marginTop: 14, padding: "12px 14px",
            background: "rgba(77,158,255,0.06)", border: "1px solid rgba(77,158,255,0.2)",
            borderRadius: 9, fontSize: 13, color: "rgba(180,200,255,0.85)", lineHeight: 1.65,
          }}>
            <span style={{ color: "#4D9EFF", fontWeight: 700 }}>💡 </span>{question.ex}
          </div>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// SELECT SCREEN — Hero landing page
// ══════════════════════════════════════════════════════════
function SelectScreen({ onStartMock, onPractice, onCoding }) {
  const diffCounts = Object.fromEntries(DIFFICULTIES.map(d => [d, BANK.filter(q => q.diff === d).length]));

  const modeCards = [
    {
      key: "timed",
      icon: "⏱",
      title: "Timed Mock Exam",
      sub: "20 questions · 20:00 countdown",
      desc: "Full simulation. Random mix across all topics and difficulties. See your score and review misses at the end.",
      color: "#4D9EFF",
      action: () => onStartMock("all"),
      badge: "POPULAR",
    },
    {
      key: "practice",
      icon: "📚",
      title: "Untimed Practice",
      sub: `${BANK.length} MCQs · instant explanations`,
      desc: "Filter by topic or difficulty. Get instant explanations after each answer. No pressure, all learning.",
      color: "#34D399",
      action: onPractice,
    },
    {
      key: "coding",
      icon: "💻",
      title: "Coding Challenges",
      sub: `${CHALLENGES.length} problems · 5 languages`,
      desc: "LeetCode-style problems with JavaScript, Python, Java, C and C++. Run code and test in browser.",
      color: "#A78BFA",
      action: onCoding,
      badge: "NEW",
    },
  ];

  return (
    <div style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      <Background />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 780, margin: "0 auto", padding: "48px 20px 80px" }}>

        {/* ── HERO ── */}
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="fade-up" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 16px", borderRadius: 999,
            background: "rgba(77,158,255,0.08)", border: "1px solid rgba(77,158,255,0.2)",
            fontSize: 11, fontFamily: "'JetBrains Mono', monospace",
            color: "#4D9EFF", letterSpacing: 1.5, textTransform: "uppercase",
            marginBottom: 28,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4D9EFF", animation: "glow-pulse 2s infinite", display: "inline-block" }} />
            Section A Prep · Adobe Hackathon 2026
          </div>

          <h1 className="fade-up" style={{
            animationDelay: "60ms",
            fontSize: "clamp(48px, 8vw, 72px)", fontWeight: 900, lineHeight: 1.05,
            letterSpacing: "-2px", marginBottom: 20,
            background: "linear-gradient(135deg, #fff 30%, #A78BFA 70%, #4D9EFF 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          }}>
            DSA Drill
          </h1>

          <p className="fade-up" style={{
            animationDelay: "120ms",
            fontSize: 17, color: "rgba(160,160,200,0.9)", maxWidth: 440, margin: "0 auto 36px",
            fontWeight: 400, lineHeight: 1.6,
          }}>
            500+ questions with difficulty tiers, LeetCode-style challenges in 5 languages, and timed mock exams.
          </p>

          {/* Stats */}
          <div className="fade-up" style={{
            animationDelay: "180ms",
            display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap",
          }}>
            {[
              { n: BANK.length,       label: "MCQ Questions", color: "#4D9EFF" },
              { n: CHALLENGES.length, label: "Code Problems",  color: "#A78BFA" },
              { n: CATEGORIES.length, label: "Topics",         color: "#34D399" },
              { n: 5,                 label: "Languages",       color: "#FBBF24" },
            ].map(s => (
              <div key={s.label} style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12, padding: "14px 20px", textAlign: "center", minWidth: 90,
              }}>
                <div style={{
                  fontSize: 28, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace",
                  color: s.color, lineHeight: 1,
                  textShadow: `0 0 20px ${s.color}60`,
                }}>
                  {s.n}
                </div>
                <div style={{ fontSize: 11, color: "rgba(160,160,200,0.6)", marginTop: 4, letterSpacing: 0.3 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── MAIN MODE CARDS ── */}
        <div style={{ display: "grid", gap: 12, marginBottom: 20 }}>
          {modeCards.map((m, i) => (
            <div key={m.key} className="fade-up" style={{ animationDelay: `${240 + i * 60}ms` }}>
              <Card onClick={m.action} glow={m.color} style={{ padding: "22px 24px", position: "relative", overflow: "hidden" }}>
                {/* Ambient glow */}
                <div style={{
                  position: "absolute", top: -40, right: -40,
                  width: 160, height: 160,
                  background: `radial-gradient(circle, ${m.color}15, transparent 70%)`,
                  pointerEvents: "none",
                }} />

                <div style={{ display: "flex", alignItems: "flex-start", gap: 18, position: "relative" }}>
                  {/* Icon */}
                  <div style={{
                    width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                    background: `${m.color}15`, border: `1px solid ${m.color}30`,
                    display: "grid", placeItems: "center", fontSize: 22,
                  }}>
                    {m.icon}
                  </div>

                  {/* Text */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                      <span style={{ fontSize: 17, fontWeight: 700, color: "#F0F0FF" }}>{m.title}</span>
                      {m.badge && (
                        <span style={{
                          fontSize: 9, fontWeight: 700, letterSpacing: 1,
                          padding: "2px 7px", borderRadius: 999,
                          color: m.color, background: `${m.color}18`,
                          border: `1px solid ${m.color}40`,
                          fontFamily: "'JetBrains Mono', monospace",
                        }}>{m.badge}</span>
                      )}
                    </div>
                    <div style={{ fontSize: 12, color: m.color, marginBottom: 6, fontFamily: "'JetBrains Mono', monospace", opacity: 0.85 }}>
                      {m.sub}
                    </div>
                    <div style={{ fontSize: 13.5, color: "rgba(160,160,200,0.75)", lineHeight: 1.5 }}>
                      {m.desc}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                    background: `${m.color}15`, border: `1px solid ${m.color}30`,
                    display: "grid", placeItems: "center", fontSize: 16, color: m.color,
                  }}>→</div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* ── DIFFICULTY MOCK GRID ── */}
        <div className="fade-up" style={{ animationDelay: "480ms", marginBottom: 36 }}>
          <div style={{
            fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: "rgba(160,160,200,0.4)",
            letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12,
          }}>
            Quick Mock by Difficulty
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {DIFFICULTIES.map(d => {
              const m = DIFF_META[d];
              return (
                <Card key={d} onClick={() => onStartMock(d)} glow={m.color} style={{ padding: "16px 18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 8, height: 8, borderRadius: "50%",
                      background: m.color, boxShadow: `0 0 10px ${m.color}`,
                    }} />
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: m.color }}>{m.label}</div>
                      <div style={{ fontSize: 11, color: "rgba(160,160,200,0.5)", fontFamily: "'JetBrains Mono', monospace" }}>
                        10 questions · {diffCounts[d]} in bank
                      </div>
                    </div>
                    <span style={{ marginLeft: "auto", color: "rgba(255,255,255,0.2)", fontSize: 14 }}>→</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* ── TOPIC PILLS ── */}
        <div className="fade-up" style={{ animationDelay: "540ms" }}>
          <div style={{
            fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: "rgba(160,160,200,0.4)",
            letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12,
          }}>
            Topics Covered
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {CATEGORIES.map((cat, i) => {
              const color = CATEGORY_COLORS[i % CATEGORY_COLORS.length];
              const cnt = BANK.filter(q => q.cat === cat).length;
              return (
                <div key={cat} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "6px 12px", borderRadius: 999,
                  background: `${color}0D`, border: `1px solid ${color}25`,
                  fontSize: 12, color: "rgba(200,200,230,0.8)",
                }}>
                  <span style={{ fontSize: 13 }}>{TOPIC_ICONS[cat] || "●"}</span>
                  {cat}
                  <span style={{
                    fontSize: 10, fontFamily: "'JetBrains Mono', monospace",
                    color: color, background: `${color}20`, borderRadius: 4, padding: "0 5px",
                  }}>{cnt}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// TOPBAR — shared nav bar
// ══════════════════════════════════════════════════════════
function Topbar({ title, sub, onBack, right }) {
  return (
    <div style={{
      position: "sticky", top: 0, zIndex: 20,
      background: "rgba(5,5,8,0.85)",
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      padding: "12px 24px",
      display: "flex", alignItems: "center", gap: 16,
    }}>
      <button onClick={onBack} style={{
        background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
        color: "rgba(160,160,200,0.8)", borderRadius: 8, padding: "6px 12px",
        fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
        transition: "all 0.15s",
      }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.09)"; e.currentTarget.style.color = "#fff"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "rgba(160,160,200,0.8)"; }}
      >
        ← Back
      </button>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#F0F0FF" }}>{title}</div>
        {sub && <div style={{ fontSize: 12, color: "rgba(160,160,200,0.55)", fontFamily: "'JetBrains Mono', monospace", marginTop: 1 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// FILTER BAR
// ══════════════════════════════════════════════════════════
function FilterBar({ diffFilter, setDiffFilter, catFilter, setCatFilter }) {
  return (
    <div style={{ padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      {/* Difficulties */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        {["All", ...DIFFICULTIES].map(d => {
          const m = d !== "All" ? DIFF_META[d] : null;
          const active = diffFilter === d;
          return (
            <button key={d} onClick={() => setDiffFilter(d)} style={{
              padding: "5px 13px", borderRadius: 999, fontSize: 11.5, fontWeight: 600, cursor: "pointer",
              border: `1px solid ${active ? (m?.border || "rgba(77,158,255,0.5)") : "rgba(255,255,255,0.07)"}`,
              background: active ? (m?.bg || "rgba(77,158,255,0.1)") : "transparent",
              color: active ? (m?.color || "#4D9EFF") : "rgba(160,160,200,0.5)",
              transition: "all 0.15s",
            }}>
              {d === "All" ? "All Difficulties" : m.label}
            </button>
          );
        })}
      </div>
      {/* Categories */}
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {["All", ...CATEGORIES].map((c, i) => {
          const color = i === 0 ? "#4D9EFF" : CATEGORY_COLORS[(i - 1) % CATEGORY_COLORS.length];
          const active = catFilter === c;
          return (
            <button key={c} onClick={() => setCatFilter(c)} style={{
              padding: "4px 11px", borderRadius: 999, fontSize: 11, cursor: "pointer",
              border: `1px solid ${active ? color + "50" : "rgba(255,255,255,0.06)"}`,
              background: active ? color + "12" : "transparent",
              color: active ? color : "rgba(160,160,200,0.4)",
              transition: "all 0.15s",
            }}>
              {c === "All" ? "All Topics" : (TOPIC_ICONS[c] ? `${TOPIC_ICONS[c]} ${c}` : c)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// PRACTICE SCREEN
// ══════════════════════════════════════════════════════════
function PracticeScreen({ onBack }) {
  const [catFilter, setCatFilter] = useState("All");
  const [diffFilter, setDiffFilter] = useState("All");
  const [answers, setAnswers] = useState({});

  const filtered = useMemo(() => BANK.filter(q =>
    (catFilter === "All" || q.cat === catFilter) &&
    (diffFilter === "All" || q.diff === diffFilter)
  ), [catFilter, diffFilter]);

  const answered = Object.keys(answers).length;
  const correct = Object.entries(answers).filter(([id, sel]) => BANK.find(q => q.id === id)?.a === sel).length;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", position: "relative" }}>
      <Background />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Topbar
          title="Practice Bank"
          sub={`${filtered.length} questions shown`}
          onBack={onBack}
          right={
            <div style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 10, padding: "8px 14px", fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12, display: "flex", gap: 12,
            }}>
              <span style={{ color: "#34D399" }}>✓ {correct}</span>
              <span style={{ color: "rgba(160,160,200,0.4)" }}>/</span>
              <span style={{ color: "rgba(160,160,200,0.6)" }}>{answered} answered</span>
            </div>
          }
        />
        <FilterBar diffFilter={diffFilter} setDiffFilter={setDiffFilter} catFilter={catFilter} setCatFilter={setCatFilter} />
        <div style={{ maxWidth: 740, margin: "0 auto", padding: "24px 20px 60px" }}>
          <div style={{ display: "grid", gap: 12 }}>
            {filtered.map((q, i) => (
              <QuestionCard key={q.id} question={q} index={i}
                selected={answers[q.id]}
                revealed={answers[q.id] !== undefined}
                animDelay={Math.min(i * 20, 200)}
                onSelect={sel => setAnswers(p => ({ ...p, [q.id]: sel }))}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// MOCK EXAM
// ══════════════════════════════════════════════════════════
function MockScreen({ questions, onSubmit, onBack }) {
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(questions.length * 60);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); onSubmit(answers); return 0; } return t - 1; });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleSubmit = () => { clearInterval(timerRef.current); onSubmit(answers); };

  const answered = Object.keys(answers).length;
  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");
  const pct = (answered / questions.length) * 100;
  const urgent = timeLeft <= 60;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", position: "relative" }}>
      <Background />
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Sticky header */}
        <div style={{
          position: "sticky", top: 0, zIndex: 20,
          background: "rgba(5,5,8,0.9)", backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "12px 24px",
        }}>
          <div style={{ maxWidth: 740, margin: "0 auto", display: "flex", alignItems: "center", gap: 16 }}>
            <button onClick={onBack} style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(160,160,200,0.7)", borderRadius: 8, padding: "6px 12px", fontSize: 13, cursor: "pointer",
            }}>← Menu</button>

            {/* Progress bar */}
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 12, color: "rgba(160,160,200,0.5)", fontFamily: "'JetBrains Mono', monospace" }}>
                <span>{answered}/{questions.length} answered</span>
              </div>
              <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 999, overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 999,
                  background: "linear-gradient(90deg, #4D9EFF, #A78BFA)",
                  width: `${pct}%`, transition: "width 0.3s ease",
                  boxShadow: "0 0 8px rgba(77,158,255,0.5)",
                }} />
              </div>
            </div>

            {/* Timer */}
            <div style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 26, fontWeight: 900,
              color: urgent ? "#F87171" : "#F0F0FF",
              animation: urgent ? "pulse 1s infinite" : "none",
              textShadow: urgent ? "0 0 20px rgba(248,113,113,0.6)" : "none",
              minWidth: 80, textAlign: "center",
            }}>
              {mins}:{secs}
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 740, margin: "0 auto", padding: "24px 20px 100px" }}>
          <div style={{ display: "grid", gap: 12 }}>
            {questions.map((q, i) => (
              <QuestionCard key={q.id} question={q} index={i}
                selected={answers[q.id]} revealed={false}
                animDelay={Math.min(i * 30, 300)}
                onSelect={sel => setAnswers(p => ({ ...p, [q.id]: sel }))}
              />
            ))}
          </div>
        </div>

        {/* Submit sticky footer */}
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          background: "rgba(5,5,8,0.95)", backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "16px 20px",
        }}>
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <button onClick={handleSubmit} style={{
              width: "100%", padding: "14px", borderRadius: 12, border: "none", cursor: "pointer",
              background: "linear-gradient(135deg, #4D9EFF, #A78BFA)",
              color: "#fff", fontSize: 15, fontWeight: 800,
              boxShadow: "0 4px 24px rgba(77,158,255,0.35)",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(77,158,255,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(77,158,255,0.35)"; }}
            >
              Submit Mock — {answered}/{questions.length} answered
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// RESULTS SCREEN
// ══════════════════════════════════════════════════════════
function ResultsScreen({ questions, answers, score, onRetry, onMenu }) {
  const pct = Math.round((score / questions.length) * 100);
  const grade = pct >= 90 ? ["🏆", "Excellent!", "#FBBF24"]
              : pct >= 75 ? ["✅", "Strong!", "#34D399"]
              : pct >= 60 ? ["📈", "Getting There", "#4D9EFF"]
              : ["📖", "Keep Practicing", "#F87171"];
  const missed = questions.filter(q => answers[q.id] !== q.a);
  const ringPct = pct;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", position: "relative" }}>
      <Background />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Topbar title="Mock Results" onBack={onMenu} />
        <div style={{ maxWidth: 740, margin: "0 auto", padding: "32px 20px 80px" }}>

          {/* Score Card */}
          <Card style={{ padding: "36px 28px", marginBottom: 16, textAlign: "center", overflow: "hidden", position: "relative" }}>
            {/* Glow bg */}
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              background: `radial-gradient(ellipse at 50% -20%, ${grade[2]}18, transparent 70%)`,
            }} />

            <div style={{ fontSize: 36 }}>{grade[0]}</div>
            <div style={{ fontSize: 48, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace", color: grade[2], lineHeight: 1, marginTop: 8, textShadow: `0 0 30px ${grade[2]}60` }}>
              {pct}%
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: grade[2], marginTop: 6 }}>{grade[1]}</div>
            <div style={{ fontSize: 15, color: "rgba(160,160,200,0.6)", marginTop: 4, fontFamily: "'JetBrains Mono', monospace" }}>
              {score} / {questions.length} correct
            </div>

            {/* Diff breakdown */}
            <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
              {DIFFICULTIES.map(d => {
                const dqs = questions.filter(q => q.diff === d);
                if (!dqs.length) return null;
                const correct = dqs.filter(q => answers[q.id] === q.a).length;
                const m = DIFF_META[d];
                return (
                  <div key={d} style={{
                    background: m.bg, border: `1px solid ${m.border}`, borderRadius: 10,
                    padding: "10px 16px", textAlign: "center", minWidth: 80,
                  }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: m.color, fontFamily: "'JetBrains Mono', monospace" }}>{correct}/{dqs.length}</div>
                    <div style={{ fontSize: 10, color: m.color + "80", marginTop: 2 }}>{m.label}</div>
                  </div>
                );
              })}
            </div>
          </Card>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 28 }}>
            <button onClick={onRetry} style={{
              padding: "13px", borderRadius: 12, border: "1px solid rgba(77,158,255,0.3)",
              background: "rgba(77,158,255,0.08)", color: "#4D9EFF", fontSize: 14, fontWeight: 700, cursor: "pointer",
              transition: "all 0.15s",
            }}>↩ New Mock</button>
            <button onClick={onMenu} style={{
              padding: "13px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.04)", color: "rgba(160,160,200,0.8)", fontSize: 14, cursor: "pointer",
              transition: "all 0.15s",
            }}>← Menu</button>
          </div>

          {missed.length > 0 && (
            <>
              <div style={{
                fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: "rgba(160,160,200,0.4)",
                letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 14,
              }}>
                Missed Questions ({missed.length})
              </div>
              <div style={{ display: "grid", gap: 12 }}>
                {missed.map(q => (
                  <QuestionCard key={q.id} question={q} index={questions.indexOf(q)}
                    selected={answers[q.id]} revealed={true} onSelect={() => {}} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// CHALLENGES LIST
// ══════════════════════════════════════════════════════════
function ChallengesListScreen({ onBack, onSelect }) {
  const [diffFilter, setDiffFilter] = useState("All");
  const [catFilter, setCatFilter] = useState("All");
  const cats = ["All", ...new Set(CHALLENGES.map(c => c.category))];
  const filtered = CHALLENGES.filter(c =>
    (diffFilter === "All" || c.difficulty === diffFilter) &&
    (catFilter === "All" || c.category === catFilter)
  );

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", position: "relative" }}>
      <Background />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Topbar
          title="Coding Challenges"
          sub={`${CHALLENGES.length} problems · Java · C · C++ · JavaScript · Python`}
          onBack={onBack}
        />

        {/* Filters */}
        <div style={{ padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
            {["All", "easy", "medium", "hard"].map(d => {
              const m = d !== "All" ? DIFF_META[d] : null;
              const active = diffFilter === d;
              return (
                <button key={d} onClick={() => setDiffFilter(d)} style={{
                  padding: "5px 13px", borderRadius: 999, fontSize: 11.5, fontWeight: 600, cursor: "pointer",
                  border: `1px solid ${active ? (m?.border || "rgba(77,158,255,0.5)") : "rgba(255,255,255,0.07)"}`,
                  background: active ? (m?.bg || "rgba(77,158,255,0.1)") : "transparent",
                  color: active ? (m?.color || "#4D9EFF") : "rgba(160,160,200,0.5)",
                  transition: "all 0.15s",
                }}>
                  {d === "All" ? "All" : m.label}
                </button>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
            {cats.map(c => {
              const active = catFilter === c;
              return (
                <button key={c} onClick={() => setCatFilter(c)} style={{
                  padding: "4px 11px", borderRadius: 999, fontSize: 11, cursor: "pointer",
                  border: `1px solid ${active ? "rgba(167,139,250,0.5)" : "rgba(255,255,255,0.06)"}`,
                  background: active ? "rgba(167,139,250,0.1)" : "transparent",
                  color: active ? "#A78BFA" : "rgba(160,160,200,0.4)",
                  transition: "all 0.15s",
                }}>{c}</button>
              );
            })}
          </div>
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 20px 60px" }}>
          <div style={{ display: "grid", gap: 8 }}>
            {filtered.map((ch, i) => {
              const m = DIFF_META[ch.difficulty] || DIFF_META.easy;
              return (
                <div key={ch.id} className="fade-up" style={{ animationDelay: `${Math.min(i * 15, 200)}ms` }}>
                  <Card onClick={() => onSelect(ch)} glow={m.color} style={{ padding: "14px 18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span style={{
                        fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
                        color: "rgba(160,160,200,0.3)", minWidth: 36,
                      }}>#{String(i + 1).padStart(3, "0")}</span>

                      {/* Dot */}
                      <div style={{ width: 7, height: 7, borderRadius: "50%", background: m.color, boxShadow: `0 0 8px ${m.color}`, flexShrink: 0 }} />

                      <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: "#F0F0FF" }}>{ch.title}</span>

                      {/* Lang icons */}
                      <div style={{ display: "flex", gap: 4 }}>
                        {["javascript","python","java","c","cpp"].map(l => {
                          const lm = LANG_META[l];
                          return (
                            <span key={l} style={{
                              fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
                              color: lm.color, background: lm.bg, fontFamily: "'JetBrains Mono', monospace",
                            }}>{lm.label}</span>
                          );
                        })}
                      </div>

                      <span style={{ fontSize: 12, color: "rgba(160,160,200,0.4)", marginLeft: 4 }}>{ch.category}</span>
                      <DiffBadge diff={ch.difficulty} />
                      <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 14 }}>→</span>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// CHALLENGE VIEW (code editor)
// ══════════════════════════════════════════════════════════
function ChallengeView({ challenge, onBack }) {
  const [lang, setLang] = useState("javascript");
  const [code, setCode] = useState(challenge.starterCode.javascript || "");
  const [results, setResults] = useState(null);
  const [showSol, setShowSol] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setCode(challenge.starterCode[lang] || `// No starter code for ${lang.toUpperCase()}`);
    setResults(null);
    setShowSol(false);
  }, [lang, challenge]);

  const runCode = useCallback(() => {
    if (lang !== "javascript") {
      setResults({ type: "info", msg: `${lang.toUpperCase()} would run server-side in a full environment. Only JavaScript runs in-browser.` });
      return;
    }
    try {
      const fn = new Function(`return (${code})`)();
      const data = challenge.testCases.map((tc, i) => {
        try {
          const args = Array.isArray(tc.input) ? tc.input : [tc.input];
          const result = fn(...args);
          const pass = JSON.stringify(result) === JSON.stringify(tc.expected);
          return { i, pass, result, expected: tc.expected, input: tc.input };
        } catch (e) { return { i, pass: false, error: e.message, input: tc.input }; }
      });
      setResults({ type: "tests", data });
    } catch (e) { setResults({ type: "error", msg: e.message }); }
  }, [code, lang, challenge]);

  const m = DIFF_META[challenge.difficulty] || DIFF_META.easy;
  const allPass = results?.type === "tests" && results.data.every(r => r.pass);

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "var(--bg)", overflow: "hidden" }}>
      {/* Topbar */}
      <div style={{
        background: "rgba(5,5,8,0.95)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "10px 20px", display: "flex", alignItems: "center", gap: 14, flexShrink: 0,
      }}>
        <button onClick={onBack} style={{
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
          color: "rgba(160,160,200,0.7)", borderRadius: 8, padding: "5px 10px", fontSize: 12, cursor: "pointer",
        }}>← Back</button>

        <div style={{ width: 7, height: 7, borderRadius: "50%", background: m.color, boxShadow: `0 0 10px ${m.color}` }} />
        <span style={{ fontSize: 15, fontWeight: 700, color: "#F0F0FF" }}>{challenge.title}</span>
        <DiffBadge diff={challenge.difficulty} />
        <span style={{
          fontSize: 11, color: "#A78BFA", background: "rgba(167,139,250,0.1)",
          border: "1px solid rgba(167,139,250,0.2)", padding: "2px 8px", borderRadius: 6,
          fontFamily: "'JetBrains Mono', monospace",
        }}>{challenge.category}</span>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(160,160,200,0.4)" }}>
          ⏱ {challenge.timeComplexity} · 💾 {challenge.spaceComplexity}
        </div>

        <button onClick={() => setShowHint(s => !s)} style={{
          background: showHint ? "rgba(251,191,36,0.12)" : "rgba(255,255,255,0.04)",
          border: `1px solid ${showHint ? "rgba(251,191,36,0.4)" : "rgba(255,255,255,0.08)"}`,
          color: showHint ? "#FBBF24" : "rgba(160,160,200,0.6)",
          borderRadius: 8, padding: "6px 12px", fontSize: 12, cursor: "pointer", transition: "all 0.15s",
        }}>💡 Hint</button>

        <button onClick={() => setShowSol(s => !s)} style={{
          background: showSol ? "rgba(167,139,250,0.12)" : "rgba(255,255,255,0.04)",
          border: `1px solid ${showSol ? "rgba(167,139,250,0.4)" : "rgba(255,255,255,0.08)"}`,
          color: showSol ? "#A78BFA" : "rgba(160,160,200,0.6)",
          borderRadius: 8, padding: "6px 12px", fontSize: 12, cursor: "pointer", transition: "all 0.15s",
        }}>{showSol ? "Hide Sol." : "Solution"}</button>

        <button onClick={runCode} style={{
          background: "linear-gradient(135deg, #34D399, #059669)",
          border: "none", color: "#fff", borderRadius: 8, padding: "7px 16px",
          fontSize: 13, fontWeight: 700, cursor: "pointer",
          boxShadow: "0 0 16px rgba(52,211,153,0.3)", transition: "all 0.15s",
        }}>▶ Run</button>
      </div>

      {/* Main body */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}>
        {/* LEFT — Description */}
        <div style={{ overflowY: "auto", padding: "20px 22px", borderRight: "1px solid rgba(255,255,255,0.05)" }}>
          {/* Description */}
          <div style={{ marginBottom: 20 }}>
            {challenge.description.split("```").map((part, idx) =>
              idx % 2 === 0
                ? <p key={idx} style={{ color: "rgba(180,180,220,0.85)", lineHeight: 1.7, fontSize: 13.5, whiteSpace: "pre-wrap", marginBottom: 8 }}>{part.trim()}</p>
                : <pre key={idx} className="code-block" style={{ marginBottom: 10 }}>{part.trim()}</pre>
            )}
          </div>

          {/* Hint */}
          {showHint && (
            <div className="fade-in" style={{
              background: "rgba(251,191,36,0.06)", border: "1px solid rgba(251,191,36,0.25)",
              borderRadius: 10, padding: "12px 14px", fontSize: 13, color: "rgba(220,200,140,0.9)",
              lineHeight: 1.65, marginBottom: 16,
            }}>
              <div style={{ fontWeight: 700, color: "#FBBF24", marginBottom: 6, fontSize: 11, letterSpacing: 0.8, fontFamily: "'JetBrains Mono', monospace" }}>HINT</div>
              {challenge.hint}
            </div>
          )}

          {/* Solution */}
          {showSol && (
            <div className="fade-in" style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 10, color: "#A78BFA", fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, marginBottom: 8 }}>SOLUTION (JavaScript)</div>
              <pre className="code-block">{challenge.solution}</pre>
            </div>
          )}

          {/* Test Results */}
          {results && (
            <div className="fade-in">
              {results.type === "error" && (
                <div style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.3)", borderRadius: 10, padding: "12px 14px", color: "#F87171", fontSize: 13 }}>
                  ❌ Error: {results.msg}
                </div>
              )}
              {results.type === "info" && (
                <div style={{ background: "rgba(77,158,255,0.08)", border: "1px solid rgba(77,158,255,0.3)", borderRadius: 10, padding: "12px 14px", color: "#4D9EFF", fontSize: 13 }}>
                  ℹ️ {results.msg}
                </div>
              )}
              {results.type === "tests" && (
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 10, color: allPass ? "#34D399" : "#F87171" }}>
                    {allPass ? "✅ All tests passed!" : `❌ ${results.data.filter(r => !r.pass).length} test(s) failed`}
                  </div>
                  {results.data.map(r => (
                    <div key={r.i} style={{
                      background: r.pass ? "rgba(52,211,153,0.06)" : "rgba(248,113,113,0.06)",
                      border: `1px solid ${r.pass ? "rgba(52,211,153,0.25)" : "rgba(248,113,113,0.25)"}`,
                      borderRadius: 8, padding: "10px 12px", marginBottom: 7,
                    }}>
                      <div style={{ fontWeight: 700, color: r.pass ? "#34D399" : "#F87171", fontSize: 12, marginBottom: 5 }}>
                        Test {r.i + 1}: {r.pass ? "✓ PASS" : "✗ FAIL"}
                      </div>
                      <div style={{ color: "rgba(160,160,200,0.6)", fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, lineHeight: 1.7 }}>
                        Input: {JSON.stringify(r.input)}<br />
                        Expected: {JSON.stringify(r.expected)}<br />
                        Got: {r.error ? `Error: ${r.error}` : JSON.stringify(r.result)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT — Code Editor */}
        <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Lang tabs */}
          <div style={{
            padding: "8px 14px", borderBottom: "1px solid rgba(255,255,255,0.05)",
            display: "flex", gap: 4, background: "rgba(255,255,255,0.01)",
          }}>
            {["javascript","python","java","c","cpp"].map(l => (
              <LangTab key={l} lang={l} active={lang === l} onClick={() => setLang(l)} />
            ))}
          </div>

          {/* Textarea */}
          <textarea value={code} onChange={e => setCode(e.target.value)} spellCheck={false} style={{
            flex: 1, background: "#020204", color: "#C0C0E0",
            border: "none", outline: "none", resize: "none",
            padding: "16px 20px",
            fontFamily: "'JetBrains Mono', monospace", fontSize: 13, lineHeight: 1.75,
            tabSize: 2,
          }}
            onKeyDown={e => {
              if (e.key === "Tab") {
                e.preventDefault();
                const s = e.target.selectionStart;
                const val = code.slice(0, s) + "  " + code.slice(e.target.selectionEnd);
                setCode(val);
                setTimeout(() => { e.target.selectionStart = e.target.selectionEnd = s + 2; }, 0);
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("select");
  const [mockQs, setMockQs] = useState([]);
  const [mockAns, setMockAns] = useState({});
  const [activeChallenge, setActiveChallenge] = useState(null);

  const startMock = useCallback((diff) => {
    const pool = diff === "all" ? BANK : BANK.filter(q => q.diff === diff);
    const count = diff === "all" ? 20 : 10;
    setMockQs(shuffle(pool).slice(0, count));
    setMockAns({});
    setScreen("mock");
  }, []);

  const handleSubmit = useCallback((ans) => { setMockAns(ans); setScreen("results"); }, []);
  const mockScore = mockQs.filter(q => mockAns[q.id] === q.a).length;

  if (screen === "select")   return <SelectScreen onStartMock={startMock} onPractice={() => setScreen("practice")} onCoding={() => setScreen("coding")} />;
  if (screen === "practice") return <PracticeScreen onBack={() => setScreen("select")} />;
  if (screen === "mock")     return <MockScreen questions={mockQs} onSubmit={handleSubmit} onBack={() => setScreen("select")} />;
  if (screen === "results")  return <ResultsScreen questions={mockQs} answers={mockAns} score={mockScore} onRetry={() => startMock("all")} onMenu={() => setScreen("select")} />;
  if (screen === "coding")   return <ChallengesListScreen onBack={() => setScreen("select")} onSelect={ch => { setActiveChallenge(ch); setScreen("challenge"); }} />;
  if (screen === "challenge" && activeChallenge) return <ChallengeView challenge={activeChallenge} onBack={() => setScreen("coding")} />;
  return null;
}
