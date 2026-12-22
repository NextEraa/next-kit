import React, { useEffect, useState } from "react";
import { LayoutGrid, Mic, Monitor, Moon, Sun, Type, Volume2 } from "lucide-react";
import {
  AudioLevelBars,
  Badge,
  DesktopAssistantWidget,
  FONT_PRESETS,
  MicrophoneButton,
  MotionProvider,
  Panel,
  RealtimeWaveform,
  ScrollProgressBar,
  VoiceAvatar,
  VoiceInteractionPanel,
  VoiceStateBadge,
  applyFontPreset,
  useVoiceEngine,
  type FontPresetId,
} from "@nextera/next-kit";
import { AllComponentsCatalog } from "./components/AllComponentsCatalog";
import { SkydiveDesktopDemo } from "./components/SkydiveDesktopDemo";
import { WebsiteMotionLab } from "./components/WebsiteMotionLab";

type SectionKey = "all" | "skydive" | "voice" | "website";

const NAV_ITEMS: Array<{ key: SectionKey; label: string; icon: React.FC<{ size?: number }> }> = [
  { key: "all", label: "All Components", icon: LayoutGrid },
  { key: "skydive", label: "Desktop Demo", icon: Monitor },
  { key: "voice", label: "Voice Lab", icon: Mic },
  { key: "website", label: "Website & Fonts", icon: Type },
];

export const App: React.FC = () => {
  const [section, setSection] = useState<SectionKey>("all");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeFont, setActiveFont] = useState<FontPresetId>("swiss-minimal");

  const voice = useVoiceEngine({
    bandCount: 24,
    sensitivity: 1.5,
    lang: "tr-TR",
    initialTranscript: "NextEra, bir AI IDE projesi için modern bir tasarım öner...",
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-nk-theme", theme);
  }, [theme]);

  useEffect(() => {
    applyFontPreset(activeFont);
  }, [activeFont]);

  return (
    <MotionProvider>
      <ScrollProgressBar />
      <div className="pg-shell nk-root">
        <aside className="pg-sidebar">
          <div className="pg-brand">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="NextEra logo"
              style={{ width: 36, height: 36, objectFit: "contain" }}
            />
            <div>
              <div style={{ fontFamily: "var(--nk-font-display)", fontWeight: 700, fontSize: "1rem" }}>
                NextEra <span style={{ color: "var(--nk-text-muted)", fontWeight: 500 }}>Kit</span>
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--nk-text-muted)" }}>@nextera/next-kit</div>
            </div>
          </div>

          <nav className="pg-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`pg-nav-item ${active ? "pg-nav-item--active" : ""}`}
                  onClick={() => setSection(item.key)}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="pg-swatch-row">
            <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
              <span style={{ color: "var(--nk-text-muted)", fontSize: "0.72rem", fontWeight: 500 }}>
                Font Pairing
              </span>
              <select
                value={activeFont}
                onChange={(e) => setActiveFont(e.target.value as FontPresetId)}
                aria-label="Select font pairing"
                style={{
                  padding: "0.42rem 0.55rem",
                  borderRadius: "var(--nk-radius-sm)",
                  background: "var(--nk-bg-base)",
                  border: "1px solid var(--nk-border-default)",
                  color: "var(--nk-text-primary)",
                  fontSize: "0.78rem",
                }}
              >
                {FONT_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </aside>

        <main className="pg-main">
          <header className="pg-topbar">
            <div>
              <h1 className="pg-title">
                {section === "all" && "All Components"}
                {section === "skydive" && "NextEra Desktop Demo"}
                {section === "voice" && "Voice Interaction Lab"}
                {section === "website" && "Website Motion & Fonts"}
              </h1>
              <p className="pg-subtitle">
                {section === "all" && "Every component in @nextera/next-kit — live preview with copy-pasteable code."}
                {section === "skydive" && "Test the floating control bar, cloud orb, AI cursor, screen annotations, and safety checkpoints."}
                {section === "voice" && "Test real Web Audio microphone input, damped waveforms, LED level boxes, and speech states."}
                {section === "website" && "Framer Motion landing-page primitives and 5 curated font pairings."}
              </p>
            </div>

            <div className="pg-theme-toggle" role="group" aria-label="Theme switcher">
              <button
                type="button"
                className={`pg-theme-btn ${theme === "light" ? "pg-theme-btn--active" : ""}`}
                onClick={() => setTheme("light")}
              >
                <Sun size={13} /> Light
              </button>
              <button
                type="button"
                className={`pg-theme-btn ${theme === "dark" ? "pg-theme-btn--active" : ""}`}
                onClick={() => setTheme("dark")}
              >
                <Moon size={13} /> Dark
              </button>
            </div>
          </header>

          {section === "all" && <AllComponentsCatalog voice={voice} />}

          {section === "skydive" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <SkydiveDesktopDemo voice={voice} />
              <div className="pg-grid-2">
                <div className="pg-desktop-stage" data-nk-theme="light">
                  <DesktopAssistantWidget
                    theme="light"
                    state={voice.state}
                    level={voice.level}
                    statusText={voice.state === "idle" ? "Connecting..." : undefined}
                    metaLabel="Demo · Light surface"
                    onToggle={() => void voice.toggleMic()}
                  />
                </div>
                <div className="pg-desktop-stage" data-nk-theme="dark">
                  <DesktopAssistantWidget
                    theme="dark"
                    state={voice.state}
                    level={voice.level}
                    statusText={voice.state === "idle" ? "Connecting..." : undefined}
                    metaLabel="Demo · Dark surface"
                    onToggle={() => void voice.toggleMic()}
                  />
                </div>
              </div>
            </div>
          )}

          {section === "voice" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <Panel padding="md">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className={`nk-btn ${voice.micActive ? "nk-btn--danger" : "nk-btn--primary"}`}
                      onClick={() => void voice.toggleMic()}
                    >
                      <Mic size={14} />
                      {voice.micActive ? "Stop Mic" : "Start Live Mic"}
                    </button>
                    <button
                      type="button"
                      className="nk-btn"
                      onClick={() =>
                        voice.state === "speaking"
                          ? voice.stopSpeaking()
                          : voice.speakText("Merhaba, NextEra ses motoru aktif ve canlı çalışıyor.")
                      }
                    >
                      <Volume2 size={14} />
                      {voice.state === "speaking" ? "Stop Speech" : "Test Speak"}
                    </button>
                    {(["idle", "listening", "thinking", "speaking"] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        className={`nk-btn nk-btn--sm ${voice.state === st ? "nk-icon-btn--active" : ""}`}
                        onClick={() => {
                          if (voice.micActive && st !== "listening") voice.stopMic();
                          voice.setState(st);
                        }}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <label style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", fontSize: "0.78rem", color: "var(--nk-text-secondary)" }}>
                    <VoiceStateBadge state={voice.state} liveMic={voice.micActive} />
                    <span>Gain {voice.sensitivity.toFixed(1)}x</span>
                    <input
                      type="range"
                      min={0.5}
                      max={3}
                      step={0.1}
                      value={voice.sensitivity}
                      onChange={(e) => voice.setSensitivity(Number(e.target.value))}
                      style={{ accentColor: "var(--nk-accent)" }}
                    />
                    <Badge tone="neutral">{Math.round(voice.level * 100)}%</Badge>
                  </label>
                </div>
              </Panel>

              <div className="pg-grid-2">
                <VoiceInteractionPanel engine={voice} avatarMode="orb" />
                <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <Panel padding="md" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                    <AudioLevelBars bands={voice.bands} columns={14} rows={8} />
                    <RealtimeWaveform bands={voice.bands} state={voice.state} variant="bars" height={60} />
                  </Panel>
                  <Panel padding="md" style={{ display: "flex", alignItems: "center", justifyContent: "space-around", flexWrap: "wrap", gap: "1.25rem" }}>
                    <VoiceAvatar state={voice.state} level={voice.level} variant="cloud" glyph="pointer" size={144} onClick={() => void voice.toggleMic()} />
                    <MicrophoneButton state={voice.state} level={voice.level} onClick={() => void voice.toggleMic()} />
                  </Panel>
                </div>
              </div>
            </div>
          )}

          {section === "website" && (
            <WebsiteMotionLab activeFont={activeFont} onSelectFont={setActiveFont} />
          )}
        </main>
      </div>
    </MotionProvider>
  );
};
