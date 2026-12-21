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
  height = 60,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const smoothedBarsRef = useRef<number[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(canvas);
    const edgeColor = styles.getPropertyValue("--nk-wave-edge").trim() || "rgba(255,255,255,0.16)";
    const midColor = styles.getPropertyValue("--nk-wave-mid").trim() || "rgba(228,228,231,0.7)";
    const peakColor = styles.getPropertyValue("--nk-wave-peak").trim() || "#ffffff";

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 320;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);
    const midY = height / 2;

    const grad = ctx.createLinearGradient(0, 0, width, 0);
    grad.addColorStop(0, edgeColor);
    grad.addColorStop(0.25, midColor);
    grad.addColorStop(0.5, peakColor);
    grad.addColorStop(0.75, midColor);
    grad.addColorStop(1, edgeColor);

    if (variant === "line" && waveform && waveform.length > 0) {
      ctx.beginPath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      waveform.forEach((sample, i) => {
        const x = (i / Math.max(1, waveform.length - 1)) * width;
        const clamped = Math.max(-0.85, Math.min(0.85, sample));
        const y = midY + clamped * (height * 0.4);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      return;
    }

    const barCount = 34;
    const gap = 4;
    const barW = Math.max(2.5, (width - gap * (barCount - 1)) / barCount);

    if (smoothedBarsRef.current.length !== barCount) {
      smoothedBarsRef.current = Array.from({ length: barCount }, () => 0.08);
    }

    ctx.fillStyle = grad;

    for (let i = 0; i < barCount; i++) {
      const distFromCenter = Math.abs((i - (barCount - 1) / 2) / (barCount / 2));
      const envelope = Math.pow(Math.max(0.12, 1 - distFromCenter * 0.88), 1.4);
      const bandIdx = Math.min(
        bands.length - 1,
        Math.floor(Math.abs(i - barCount / 2) * (bands.length / (barCount / 2)))
      );
      const target = Math.min(1, Math.max(0.06, bands[bandIdx] ?? 0.08));
      const prev = smoothedBarsRef.current[i];
      const next = prev + (target - prev) * (target > prev ? 0.35 : 0.18);
      smoothedBarsRef.current[i] = next;

      const maxBarH = height - 10;
      const barH = Math.max(4, Math.min(maxBarH, next * envelope * maxBarH));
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
