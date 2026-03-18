// theme.js — Single source of truth for the entire platform's visual identity.
//
// Import this file whenever you need raw colour values (charts, inline styles, etc.).
// For Tailwind usage the same tokens are mirrored as CSS custom-properties
// (see tailwind.config.js  →  colors.t.*  and  index.css  →  :root).

const theme = {
  colors: {
    // ===== BACKGROUND SYSTEM =====
    background: "#09090b",           // main canvas / page bg
    surface: "#111111",              // cards, panels, sidebar
    surfaceAlt: "#1a1a1a",           // hover / secondary surface, sub-header

    // ===== TEXT =====
    textPrimary: "#ffffff",
    textSecondary: "#a1a1aa",
    textMuted: "#6b7280",

    // ===== BORDER =====
    border: "#27272a",
    borderSoft: "rgba(255,255,255,0.05)",

    // ===== BRAND / PRIMARY =====
    primary: "#10b981",              // emerald-500 — main brand accent
    primaryHover: "#059669",         // emerald-600

    // ===== STATUS COLORS =====
    success: "#10b981",
    warning: "#f59e0b",
    danger: "#ff2d2d",
    info: "#3b82f6",

    // ===== CHART COLORS =====
    chart: {
      pipelines: "#3b82f6",
      services: "#f59e0b",
      websites: "#10b981",
    },

    // ===== SPECIAL =====
    overlay: "rgba(0,0,0,0.6)",
    shadow: "rgba(0,0,0,0.5)",
  },

  // ===== SPACING =====
  spacing: (factor) => `${factor * 8}px`,

  // ===== BORDER RADIUS =====
  radius: {
    sm: "6px",
    md: "10px",
    lg: "16px",
  },

  // ===== SHADOWS =====
  shadows: {
    card: "0 4px 20px rgba(0,0,0,0.5)",
    hover: "0 6px 25px rgba(0,0,0,0.7)",
  },
};

// ── Tailwind-ready class-name helpers ─────────────────────────────────────────
// Use these constants in JSX className strings so every component stays in sync.
export const tw = {
  // Backgrounds
  pageBg:      "bg-[#09090b]",
  surface:     "bg-[#111111]",
  surfaceAlt:  "bg-[#1a1a1a]",

  // Text
  textPrimary:   "text-white",
  textSecondary: "text-[#a1a1aa]",
  textMuted:     "text-[#6b7280]",

  // Borders
  border:     "border-[#27272a]",
  borderSoft: "border-white/5",

  // Brand
  accent:      "text-emerald-500",
  accentBg:    "bg-emerald-500",
  accentHover: "hover:bg-emerald-600",

  // Status
  success: "text-emerald-500",
  warning: "text-amber-500",
  danger:  "text-[#ff2d2d]",
  info:    "text-blue-500",

  // Common card style
  card: "bg-[#111111] border border-[#27272a] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)]",
  cardHover: "hover:shadow-[0_6px_25px_rgba(0,0,0,0.7)] hover:border-[#3f3f46] transition-all duration-200",

  // Common input / select
  input: "bg-[#1a1a1a] border border-[#27272a] text-sm text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500/60 placeholder:text-[#6b7280]",

  // Common button base
  btnPrimary: "bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg px-4 py-2 transition-colors duration-150",
  btnGhost:   "bg-transparent hover:bg-[#1a1a1a] text-[#a1a1aa] hover:text-white border border-[#27272a] rounded-lg px-4 py-2 transition-colors duration-150",
};

export default theme;