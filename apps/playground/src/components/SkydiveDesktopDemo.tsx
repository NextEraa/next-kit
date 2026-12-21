import React, { useState } from "react";
import { Play, ShieldAlert, Sparkles } from "lucide-react";
import {
  AICursorOverlay,
  ActionConfirmationPill,
  DesktopAssistantWidget,
  FloatingControlBar,
  LiveSteeringFeed,
  ScreenAnnotationOverlay,
  ScreenContextPill,
  type AssistantMode,
  type ScreenAnnotationItem,
  type SteeringStep,
  type VoiceEngineResult,
} from "@vsforce/next-kit";

interface SkydiveDesktopDemoProps {
  voice: VoiceEngineResult;
}

const GUIDE_ANNOTATIONS: ScreenAnnotationItem[] = [
  {
    id: "ann-1",
    x: 6,
    y: 35,
    width: 39,
    height: 22,
    step: 1,
    label: "Enable real-time screen vision here",
    kind: "highlight",
  },
  {
    id: "ann-2",
    x: 52,
    y: 65,
    width: 34,
    height: 16,
    step: 2,
    label: "Click Export to publish bundle",
    kind: "highlight",
  },
];

export const SkydiveDesktopDemo: React.FC<SkydiveDesktopDemoProps> = ({ voice }) => {
  const [mode, setMode] = useState<AssistantMode>("act");
  const [paused, setPaused] = useState(false);
  const [sharing, setSharing] = useState(true);
  const [annotations, setAnnotations] = useState<ScreenAnnotationItem[]>([]);
  const [cursor, setCursor] = useState({ x: 34, y: 46, label: "NextDive · Idle", clicking: false, visible: false });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [visionToggle, setVisionToggle] = useState(true);
  const [deployStatus, setDeployStatus] = useState("Ready to publish v0.2.0");
  const [steps, setSteps] = useState<SteeringStep[]>([
    { id: "1", kind: "voice", text: "“Open Settings and prepare the production release”", status: "done", time: "01:36" },
    { id: "2", kind: "action", text: "Focused window: NextDive Desktop", status: "done", time: "01:36" },
  ]);

  const appendStep = (kind: SteeringStep["kind"], text: string, status: SteeringStep["status"] = "done") => {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setSteps((prev) => [
      ...prev.slice(-3).map((s) => (s.status === "active" ? { ...s, status: "done" as const } : s)),
      { id: `${Date.now()}-${Math.random()}`, kind, text, status, time },
    ]);
  };

  const runGuideDemo = () => {
    setMode("guide");
    setConfirmOpen(false);
    setCursor((c) => ({ ...c, visible: false }));
    setAnnotations(GUIDE_ANNOTATIONS);
    appendStep("action", "Highlighting 2 UI targets on screen (Guide Mode)", "done");
  };

  const runAutonomousAct = () => {
    setMode("act");
    setAnnotations([]);
    setConfirmOpen(false);
    setPaused(false);
    setCursor({ x: 24, y: 44, label: "NextDive · Moving to toggle", clicking: false, visible: true });
    appendStep("action", "Navigating AI cursor to Screen Vision toggle", "active");

    window.setTimeout(() => {
      setCursor({ x: 26, y: 46, label: "NextDive · Clicking", clicking: true, visible: true });
      setVisionToggle((v) => !v);
    }, 750);

    window.setTimeout(() => {
      setCursor({ x: 66, y: 72, label: "NextDive · Inspecting Deploy", clicking: false, visible: true });
      appendStep("action", "Reached sensitive action: Deploy v0.2.0", "active");
    }, 1550);

    window.setTimeout(() => {
      setCursor({ x: 66, y: 72, label: "NextDive · Waiting confirmation", clicking: false, visible: true });
      setConfirmOpen(true);
      appendStep("confirm", "Paused for user confirmation before deploy", "waiting");
    }, 2200);
  };

  const handleSteerText = (text: string) => {
    voice.setTranscript(text);
    appendStep("voice", `“${text}”`, "done");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.6rem", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
          <button type="button" className="nk-btn nk-btn--primary nk-btn--sm" onClick={runAutonomousAct}>
            <Play size={13} /> Simulate Autonomous Act
          </button>
          <button type="button" className="nk-btn nk-btn--sm" onClick={runGuideDemo}>
            <Sparkles size={13} /> Simulate Guide Annotations
          </button>
          <button
            type="button"
            className="nk-btn nk-btn--sm"
            onClick={() => setConfirmOpen((v) => !v)}
          >
            <ShieldAlert size={13} /> Toggle Safety Checkpoint
          </button>
        </div>
        <span style={{ fontSize: "0.75rem", color: "var(--nk-text-muted)" }}>
          Interactive Skydive Desktop Overlay Sandbox
        </span>
      </div>

      {/* Simulated Desktop Surface */}
      <div className="pg-skydive-desktop">
        {/* Top-Center Floating Command Bar */}
        <div style={{ display: "flex", justifyContent: "center", position: "relative", zIndex: 20 }}>
          <FloatingControlBar
            state={voice.state}
            mode={mode}
            onModeChange={(next) => {
              setMode(next);
              if (next === "guide") runGuideDemo();
            }}
            bands={voice.bands}
            paused={paused}
            onTogglePause={() => setPaused((p) => !p)}
            onStop={() => {
              voice.stopMic();
              voice.stopSpeaking();
              setAnnotations([]);
              setConfirmOpen(false);
              setCursor((c) => ({ ...c, visible: false }));
            }}
            onToggleMic={() => void voice.toggleMic()}
            onSendText={handleSteerText}
          />
        </div>

        {/* Top-Left Screen Context Vision Pill */}
        <div style={{ display: "flex", justifyContent: "flex-start", marginTop: "0.75rem", position: "relative", zIndex: 18 }}>
          <ScreenContextPill
            windowTitle="NextDive Desktop — Settings"
            sharing={sharing}
            onToggleSharing={() => setSharing((s) => !s)}
          />
        </div>

        {/* Mock Native Desktop Window underneath the overlay */}
        <div className="pg-mock-window">
          <div className="pg-mock-window-bar">
            <span style={{ display: "inline-flex", gap: "6px" }}>
              <span className="pg-win-dot" />
              <span className="pg-win-dot" />
              <span className="pg-win-dot" />
            </span>
            <span style={{ fontSize: "0.74rem", color: "var(--nk-text-muted)", fontWeight: 500 }}>
              Workspace Preferences — NextDive
            </span>
            <span style={{ width: 32 }} />
          </div>

          <div className="pg-mock-window-body">
            <div className="pg-mock-card">
              <div>
                <div style={{ fontSize: "0.84rem", fontWeight: 600 }}>Real-Time Screen Vision</div>
                <div style={{ fontSize: "0.74rem", color: "var(--nk-text-muted)", marginTop: "0.15rem" }}>
                  Stream active desktop window context at 2 fps
                </div>
              </div>
              <button
                type="button"
                className={`nk-btn nk-btn--sm ${visionToggle ? "nk-btn--primary" : ""}`}
                onClick={() => setVisionToggle((v) => !v)}
              >
                {visionToggle ? "Enabled" : "Off"}
              </button>
            </div>

            <div className="pg-mock-card">
              <div>
                <div style={{ fontSize: "0.84rem", fontWeight: 600 }}>Production Release</div>
                <div style={{ fontSize: "0.74rem", color: "var(--nk-text-muted)", marginTop: "0.15rem" }}>
                  {deployStatus}
                </div>
              </div>
              <button
                type="button"
                className="nk-btn nk-btn--sm nk-btn--primary"
                onClick={() => setConfirmOpen(true)}
              >
                Export &amp; Deploy
              </button>
            </div>
          </div>

          {/* Dynamic On-Screen Annotations Layer */}
          <ScreenAnnotationOverlay
            annotations={annotations}
            onDismiss={(id) => setAnnotations((prev) => prev.filter((a) => a.id !== id))}
          />

          {/* Autonomous AI Cursor Layer */}
          <AICursorOverlay
            x={cursor.x}
            y={cursor.y}
            label={cursor.label}
            clicking={cursor.clicking}
            visible={cursor.visible}
          />
        </div>

        {/* Inline Safety Confirmation Checkpoint */}
        {confirmOpen && (
          <div style={{ display: "flex", justifyContent: "center", position: "relative", zIndex: 24, marginTop: "-14px" }}>
            <ActionConfirmationPill
              title="Deploy NextDive v0.2.0 to production?"
              detail="Skydive paused before clicking Export & Deploy"
              riskLevel="high"
              onApprove={() => {
                setConfirmOpen(false);
                setDeployStatus("Published v0.2.0 cleanly!");
                setCursor((c) => ({ ...c, label: "NextDive · Done", clicking: true }));
                appendStep("action", "User approved — deployed v0.2.0", "done");
              }}
              onDeny={() => {
                setConfirmOpen(false);
                setDeployStatus("Deployment cancelled by user");
                setCursor((c) => ({ ...c, visible: false }));
                appendStep("confirm", "User denied deployment checkpoint", "done");
              }}
            />
          </div>
        )}

        {/* Bottom Row: Live Steering Feed (left) + Floating Cloud Orb Widget (right) */}
        <div className="pg-skydive-footer">
          <LiveSteeringFeed steps={steps} />
          <DesktopAssistantWidget
            logoSrc="/images/logo.png"
            state={voice.state}
            level={voice.level}
            statusText={
              voice.state === "idle"
                ? paused
                  ? "Paused"
                  : mode === "guide"
                    ? "Guiding..."
                    : "Connecting..."
                : undefined
            }
            onToggle={() => void voice.toggleMic()}
          />
        </div>
      </div>
    </div>
  );
};
