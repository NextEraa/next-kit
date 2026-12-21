import React, { useEffect, useRef } from "react";
import { Loader2, Mic, Volume2 } from "lucide-react";
import { cn } from "../utils/cn";
import type { VoiceState } from "./useVoiceEngine";

export interface VoiceAvatarProps {
  state: VoiceState;
  /** Normalized 0..1 audio level */
  level?: number;
  size?: number;
  /** Official logo image URL (renders the real frosted logo with audio-reactive halo & breathing) */
  logoSrc?: string;
  /** Fallback visual style when logoSrc is omitted */
  variant?: "cloud" | "rings";
  /** Center icon glyph for fallback canvas mode */
  glyph?: "mic" | "pointer";
  onClick?: () => void;
  className?: string;
}

/**
 * Audio-reactive Voice AI Avatar.
 * When `logoSrc` is provided, renders the authentic brand logo intact with
 * damped breathing motion and subtle outer acoustic rings — never distorting the mark.
 */
export const VoiceAvatar: React.FC<VoiceAvatarProps> = ({
  state,
  level = 0,
  size = 160,
  logoSrc,
  variant = "cloud",
  glyph = "mic",
  onClick,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const targetLevelRef = useRef(level);
  const smoothLevelRef = useRef(0);
  const stateRef = useRef(state);
  targetLevelRef.current = Math.max(0, Math.min(1, level));
  stateRef.current = state;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      const t = now / 1000;

      const target = targetLevelRef.current;
      const rate = target > smoothLevelRef.current ? 0.14 : 0.08;
      smoothLevelRef.current += (target - smoothLevelRef.current) * rate;
      const lvl = smoothLevelRef.current;
      const st = stateRef.current;

      const rootTheme =
        canvas.closest("[data-nk-theme]")?.getAttribute("data-nk-theme") ??
        document.documentElement.getAttribute("data-nk-theme") ??
        "dark";
      const isLight = rootTheme === "light";

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const maxSafeR = size * 0.46;

      // Mode A: Authentic brand logo intact + damped acoustic halo & rings
      if (logoSrc) {
        const speed = st === "thinking" ? 1.4 : st === "speaking" ? 1.2 : st === "listening" ? 0.95 : 0.4;
        const breathe = 1 + (st === "idle" ? Math.sin(t * 1.4) * 0.015 : lvl * 0.065);
        const tiltDeg = st === "idle" ? Math.sin(t * 0.7) * 1.5 : Math.sin(t * speed * 1.3) * (2.5 + lvl * 3.5);

        if (logoRef.current) {
          logoRef.current.style.transform = `scale(${breathe.toFixed(4)}) rotate(${tiltDeg.toFixed(2)}deg)`;
        }

        // Soft ice-silver ambient glow behind the logo
        const glowR = Math.min(maxSafeR, size * (0.37 + lvl * 0.07));
        const glow = ctx.createRadialGradient(cx, cy, size * 0.14, cx, cy, glowR);
        if (isLight) {
          glow.addColorStop(0, `rgba(148, 178, 218, ${(0.28 + lvl * 0.2).toFixed(3)})`);
          glow.addColorStop(1, "rgba(148, 178, 218, 0)");
        } else {
          glow.addColorStop(0, `rgba(190, 214, 248, ${(0.22 + lvl * 0.2).toFixed(3)})`);
          glow.addColorStop(1, "rgba(190, 214, 248, 0)");
        }
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Delicate concentric acoustic pulse rings (only prominent when active)
        const ringCount = st === "idle" ? 1 : 2;
        for (let rIdx = 0; rIdx < ringCount; rIdx++) {
          const cycle = (t * (0.45 + rIdx * 0.15) + rIdx * 0.5) % 1;
          const r = size * 0.34 + cycle * (maxSafeR - size * 0.34);
          const alpha = (1 - cycle) * (st === "idle" ? 0.12 : 0.18 + lvl * 0.28);
          ctx.beginPath();
          ctx.arc(cx, cy, Math.min(maxSafeR, r), 0, Math.PI * 2);
          ctx.strokeStyle = isLight
            ? `rgba(100, 128, 168, ${alpha.toFixed(3)})`
            : `rgba(210, 226, 250, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
        return;
      }

      // Mode B: Fallback minimal concentric rings when no logoSrc is supplied
      const coreR = size * 0.24;
      const baseWaveR = size * 0.32;
      const maxAmp = Math.max(4, maxSafeR - baseWaveR - 4);
      const amp = Math.min(maxAmp * 0.85, (st === "idle" ? 2 : 3.5) + lvl * maxAmp * 0.78);
      const speed = st === "thinking" ? 1.5 : st === "speaking" ? 1.25 : 0.95;

      for (let s = 0; s < 5; s++) {
        const frac = s / 4;
        ctx.beginPath();
        for (let i = 0; i <= 96; i++) {
          const theta = (i / 96) * Math.PI * 2;
          const wave = Math.sin(theta * 3 + t * speed + s * 0.6) * amp;
          const r = Math.min(maxSafeR, Math.max(coreR + 3, baseWaveR + (frac - 0.5) * 6 + wave));
          const x = cx + Math.cos(theta) * r;
          const y = cy + Math.sin(theta) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        const alpha = (0.14 + 0.26 * Math.sin(frac * Math.PI)) * (0.75 + lvl * 0.35);
        ctx.strokeStyle = isLight
          ? `rgba(24, 24, 27, ${alpha.toFixed(3)})`
          : `rgba(244, 244, 245, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(cx, cy, coreR * (1 + lvl * 0.05), 0, Math.PI * 2);
      ctx.fillStyle = isLight ? "#ffffff" : "#1c1c21";
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = isLight ? "rgba(24, 24, 27, 0.16)" : "rgba(255, 255, 255, 0.24)";
      ctx.stroke();
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [size, logoSrc, variant]);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Voice AI Avatar (${state})`}
      className={cn("nk-voice-avatar", className)}
      style={{
        position: "relative",
        width: size,
        height: size,
        padding: 0,
        border: 0,
        borderRadius: "9999px",
        background: "transparent",
        cursor: onClick ? "pointer" : "default",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <canvas ref={canvasRef} style={{ width: size, height: size, display: "block" }} />
      {logoSrc ? (
        <img
          ref={logoRef}
          src={logoSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{
            position: "absolute",
            width: Math.round(size * 0.78),
            height: Math.round(size * 0.78),
            objectFit: "contain",
            pointerEvents: "none",
            willChange: "transform",
            filter: "drop-shadow(0 10px 24px rgba(130, 160, 204, 0.26))",
          }}
        />
      ) : (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--nk-text-primary)",
          }}
        >
          {state === "thinking" ? (
            <Loader2 size={Math.round(size * 0.17)} className="nk-spin" />
          ) : state === "speaking" ? (
            <Volume2 size={Math.round(size * 0.17)} />
          ) : glyph === "pointer" ? (
            <svg width={Math.round(size * 0.22)} height={Math.round(size * 0.22)} viewBox="0 0 24 24" fill="currentColor">
              <path d="M5.2 4.6c-.9-.4-1.8.4-1.5 1.3l3.6 12.1c.3 1 1.7 1.1 2.2.2l2.9-4.7 5.2-1.8c1-.3 1.1-1.7.2-2.1L5.2 4.6z" />
            </svg>
          ) : (
            <Mic size={Math.round(size * 0.17)} />
          )}
        </span>
      )}
    </button>
  );
};
