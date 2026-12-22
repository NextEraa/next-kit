import React from "react";
import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AICursorOverlay } from "../overlay/AICursorOverlay";
import { DesktopAssistantWidget } from "../voice/DesktopAssistantWidget";
import { DiffViewer, computeLineDiff } from "../dev/DiffViewer";
import { TerminalPanel } from "../dev/TerminalPanel";
import { useVoiceEngine } from "../voice/useVoiceEngine";

function makeDeferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function makeMockStream() {
  const stop = vi.fn();
  const stream = {
    getTracks: () => [{ stop }],
  } as unknown as MediaStream;
  return { stream, stop };
}

function makeMockAudioContext() {
  const close = vi.fn().mockResolvedValue(undefined);
  const connect = vi.fn();
  class MockAudioContext {
    createMediaStreamSource = vi.fn(() => ({ connect }));
    createAnalyser = vi.fn(() => ({
      fftSize: 256,
      smoothingTimeConstant: 0.78,
      getByteFrequencyData: vi.fn(),
      getByteTimeDomainData: vi.fn(),
    }));
    close = close;
  }
  return { MockAudioContext, close };
}

describe("next-kit fixes (#14–#18)", () => {
  const origMediaDevices = navigator.mediaDevices;
  const origAudioContext = window.AudioContext;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    Object.defineProperty(navigator, "mediaDevices", {
      value: origMediaDevices,
      configurable: true,
    });
    Object.defineProperty(window, "AudioContext", {
      value: origAudioContext,
      configurable: true,
    });
  });

  describe("#14 microphone cleanup", () => {
    it("stops microphone tracks when component unmounts while permission prompt is pending", async () => {
      const deferred = makeDeferred<MediaStream>();
      const { stream, stop } = makeMockStream();
      const { MockAudioContext } = makeMockAudioContext();

      Object.defineProperty(navigator, "mediaDevices", {
        value: { getUserMedia: vi.fn(() => deferred.promise) },
        configurable: true,
      });
      Object.defineProperty(window, "AudioContext", {
        value: MockAudioContext,
        configurable: true,
      });

      const { result, unmount } = renderHook(() => useVoiceEngine());
      let startPromise!: Promise<void>;
      act(() => {
        startPromise = result.current.startMic();
      });

      unmount();

      await act(async () => {
        deferred.resolve(stream);
        await startPromise;
      });

      expect(stop).toHaveBeenCalledOnce();
    });

    it("stops microphone tracks when toggleMic is double-clicked rapidly while starting", async () => {
      const deferred = makeDeferred<MediaStream>();
      const { stream, stop } = makeMockStream();
      const { MockAudioContext } = makeMockAudioContext();

      Object.defineProperty(navigator, "mediaDevices", {
        value: { getUserMedia: vi.fn(() => deferred.promise) },
        configurable: true,
      });
      Object.defineProperty(window, "AudioContext", {
        value: MockAudioContext,
        configurable: true,
      });

      const { result } = renderHook(() => useVoiceEngine());
      let firstToggle!: Promise<void>;
      act(() => {
        firstToggle = result.current.toggleMic();
      });
      // Second click cancels while getUserMedia is still pending
      await act(async () => {
        await result.current.toggleMic();
      });

      await act(async () => {
        deferred.resolve(stream);
        await firstToggle;
      });

      expect(stop).toHaveBeenCalledOnce();
      expect(result.current.micActive).toBe(false);
      expect(result.current.state).toBe("idle");
    });

    it("stops microphone tracks when AudioContext initialization throws", async () => {
      const { stream, stop } = makeMockStream();
      class BrokenAudioContext {
        constructor() {
          throw new Error("Audio hardware unavailable");
        }
      }

      Object.defineProperty(navigator, "mediaDevices", {
        value: { getUserMedia: vi.fn().mockResolvedValue(stream) },
        configurable: true,
      });
      Object.defineProperty(window, "AudioContext", {
        value: BrokenAudioContext,
        configurable: true,
      });

      const { result } = renderHook(() => useVoiceEngine());
      await act(async () => {
        await result.current.startMic();
      });

      expect(stop).toHaveBeenCalledOnce();
      expect(result.current.micActive).toBe(false);
      expect(result.current.state).toBe("idle");
      expect(result.current.micError).toMatch(/Audio hardware unavailable/i);
    });
  });

  describe("#15 no fake hardcoded data in components", () => {
    it("TerminalPanel starts empty and reports an error when no runner is connected", () => {
      render(<TerminalPanel />);
      expect(screen.getByText("No terminal output.")).toBeInTheDocument();
      expect(screen.queryByText(/Built ESM/i)).not.toBeInTheDocument();

      const input = screen.getByLabelText("Terminal command input");
      fireEvent.change(input, { target: { value: "test" } });
      fireEvent.submit(input.closest("form")!);

      expect(screen.queryByText(/12\/12 component tests passed/i)).not.toBeInTheDocument();
      expect(screen.getByText(/No command runner connected/i)).toBeInTheDocument();
    });

    it("DesktopAssistantWidget omits fake usage quota when metaLabel is not provided", () => {
      render(<DesktopAssistantWidget state="idle" />);
      expect(screen.queryByText(/Weekly limit/i)).not.toBeInTheDocument();
    });

    it("useVoiceEngine starts with an empty transcript and stays idle with error when mic API is missing", async () => {
      Object.defineProperty(navigator, "mediaDevices", {
        value: undefined,
        configurable: true,
      });

      const { result } = renderHook(() => useVoiceEngine());
      expect(result.current.transcript).toBe("");

      await act(async () => {
        await result.current.startMic();
      });

      expect(result.current.state).toBe("idle");
      expect(result.current.micActive).toBe(false);
      expect(result.current.micError).toBeTruthy();
    });
  });

  describe("#16 AICursorOverlay renders all four screen corners accurately", () => {
    it("positions cursor at 0%, 100% corners without clamping inward to 2%-96%", () => {
      const corners = [
        { x: 0, y: 0 },
        { x: 100, y: 0 },
        { x: 0, y: 100 },
        { x: 100, y: 100 },
      ];

      for (const { x, y } of corners) {
        const { container, unmount } = render(<AICursorOverlay x={x} y={y} label="Target" />);
        const cursor = container.querySelector(".nk-ai-cursor") as HTMLElement;
        expect(cursor.style.left).toBe(`${x}%`);
        expect(cursor.style.top).toBe(`${y}%`);
        unmount();
      }
    });
  });

  describe("#17 no idle re-renders in useVoiceEngine", () => {
    it("does not schedule requestAnimationFrame or re-render while idle", () => {
      const rafSpy = vi.spyOn(window, "requestAnimationFrame");
      let renderCount = 0;

      renderHook(() => {
        renderCount += 1;
        return useVoiceEngine();
      });

      expect(renderCount).toBe(1);
      expect(rafSpy).not.toHaveBeenCalled();
    });
  });

  describe("#18 accurate line-aligned DiffViewer (unified & split)", () => {
    it("marks only 1 added line when 1 line is prepended to a 9-line file", () => {
      const lines = Array.from({ length: 9 }, (_, i) => `const line${i + 1} = ${i + 1};`);
      const before = lines.join("\n");
      const after = ["// added header", ...lines].join("\n");

      const diff = computeLineDiff(before, after);
      expect(diff.filter((d) => d.kind === "add")).toHaveLength(1);
      expect(diff.filter((d) => d.kind === "del")).toHaveLength(0);
      expect(diff.filter((d) => d.kind === "ctx")).toHaveLength(9);

      const { container } = render(<DiffViewer fileName="sample.ts" before={before} after={after} />);
      fireEvent.click(screen.getByRole("button", { name: "Split" }));

      const addedSplitRows = container.querySelectorAll('[data-diff-side="right"][data-diff-kind="add"]');
      const deletedSplitRows = container.querySelectorAll('[data-diff-side="left"][data-diff-kind="del"]');
      const ctxRightRows = container.querySelectorAll('[data-diff-side="right"][data-diff-kind="ctx"]');

      expect(addedSplitRows).toHaveLength(1);
      expect(deletedSplitRows).toHaveLength(0);
      expect(ctxRightRows).toHaveLength(9);
    });
  });
});
