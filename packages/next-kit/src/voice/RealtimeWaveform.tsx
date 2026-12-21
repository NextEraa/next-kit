import React, { useEffect, useRef } from "react";
import { cn } from "../utils/cn";
import type { VoiceState } from "./useVoiceEngine";

export interface RealtimeWaveformProps {
  bands: number[];
  waveform?: number[];
  state?: VoiceState;
  variant?: "bars" | "line";
  height?: number;
  className?: string;
}

export const RealtimeWaveform: React.FC<RealtimeWaveformProps> = ({
  bands,
  waveform,
  state = "idle",
  variant = "bars",
  height = 68,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 320;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);
    const midY = height / 2;

    const grad = ctx.createLinearGradient(0, 0, width, 0);
    grad.addColorStop(0, "rgba(56, 189, 248, 0.25)");
    grad.addColorStop(0.22, "#38BDF8");
    grad.addColorStop(0.5, "#8B5CF6");
    grad.addColorStop(0.78, "#C084FC");
    grad.addColorStop(1, "rgba(56, 189, 248, 0.25)");

    if (variant === "line" && waveform && waveform.length > 0) {
      ctx.beginPath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.4;
      ctx.shadowColor = "rgba(139, 92, 246, 0.65)";
      ctx.shadowBlur = 12;

      waveform.forEach((sample, i) => {
        const x = (i / Math.max(1, waveform.length - 1)) * width;
        const y = midY + sample * (height * 0.42);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      return;
    }

    const barCount = Math.max(24, bands.length * 2);
    const gap = 3;
    const barW = Math.max(2, (width - gap * (barCount - 1)) / barCount);

    ctx.fillStyle = grad;
    ctx.shadowColor = state === "speaking" ? "rgba(34, 211, 238, 0.55)" : "rgba(139, 92, 246, 0.55)";
    ctx.shadowBlur = 10;

    for (let i = 0; i < barCount; i++) {
      const distFromCenter = Math.abs((i - (barCount - 1) / 2) / (barCount / 2));
      const envelope = Math.pow(Math.max(0.08, 1 - distFromCenter * 0.92), 1.35);
      const bandIdx = Math.min(
        bands.length - 1,
        Math.floor(Math.abs(i - barCount / 2) * (bands.length / (barCount / 2)))
      );
      const raw = bands[bandIdx] ?? 0.08;
      const barH = Math.max(4, raw * envelope * (height - 8));
      const x = i * (barW + gap);
      const y = midY - barH / 2;

      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, barW / 2);
      ctx.fill();
    }
  }, [bands, waveform, state, variant, height]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("nk-waveform", className)}
      style={{ width: "100%", height, display: "block" }}
      aria-label="Realtime audio waveform"
    />
  );
};
