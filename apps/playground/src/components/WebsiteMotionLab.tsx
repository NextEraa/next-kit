import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, RotateCcw, Sparkles } from "lucide-react";
import {
  AnimatedTabs,
  Badge,
  BlurTextReveal,
  BodyText,
  DisplayHeading,
  FONT_PRESETS,
  InfiniteMarquee,
  KbdShortcut,
  LeadText,
  MagneticButton,
  MonoLabel,
  Panel,
  SectionHeading,
  SpotlightCard,
  StaggerGrid,
  StaggerItem,
  WordRotate,
  type FontPresetId,
} from "@vsforce/next-kit";

interface WebsiteMotionLabProps {
  activeFont: FontPresetId;
  onSelectFont: (id: FontPresetId) => void;
}

export const WebsiteMotionLab: React.FC<WebsiteMotionLabProps> = ({
  activeFont,
  onSelectFont,
}) => {
  const [heroNonce, setHeroNonce] = useState(0);
  const [staggerNonce, setStaggerNonce] = useState(0);
  const [pricingTab, setPricingTab] = useState("desktop");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const currentPreset = FONT_PRESETS.find((p) => p.id === activeFont) ?? FONT_PRESETS[0];

  const copyFontSnippet = (id: FontPresetId) => {
    const preset = FONT_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    const snippet = `<link rel="stylesheet" href="${preset.googleFontsHref}" />\n\n:root {\n  --nk-font-display: ${preset.displayStack};\n  --nk-font-sans: ${preset.bodyStack};\n  --nk-font-mono: ${preset.monoStack};\n}`;
    navigator.clipboard?.writeText(snippet).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
      {/* 1. Website Hero Motion Preview */}
      <Panel padding="lg" variant="glow">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
          <Badge tone="neutral">
            <Sparkles size={12} /> Framer Motion Website Hero
          </Badge>
          <button
            type="button"
            className="nk-btn nk-btn--sm"
            onClick={() => setHeroNonce((n) => n + 1)}
          >
            <RotateCcw size={13} /> Replay Hero Reveal
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
          <BlurTextReveal
            key={heroNonce}
            text="A quiet AI companion that sees your screen and"
            as="h1"
            className="nk-type-display"
          />

          <div className="nk-type-display" style={{ color: "var(--nk-text-muted)" }}>
            <WordRotate
              words={["guides every click.", "acts with precision.", "steers by voice."]}
              intervalMs={2400}
            />
          </div>

          <LeadText>
            Built with GPU-accelerated Framer Motion primitives, zero-rerender pointer spotlights,
            and monochrome Light &amp; Dark surfaces ready for your NextDive landing page.
          </LeadText>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginTop: "0.35rem" }}>
            <MagneticButton variant="primary">
              Download for Desktop <ArrowUpRight size={15} />
            </MagneticButton>
            <MagneticButton variant="secondary">
              Explore Components
            </MagneticButton>
            <KbdShortcut keys={["Ctrl", "Space"]} />
          </div>
        </div>
      </Panel>

      {/* 2. Infinite Feature Marquee */}
      <InfiniteMarquee
        items={[
          "Real-time Screen Vision",
          "Floating Cloud Orb",
          "Autonomous AI Cursor",
          "Inline Safety Checkpoints",
          "Light & Dark Monochrome",
          "60fps Web Audio FFT",
          "LazyMotion domAnimation",
          "WCAG 2.1 AA Focus",
        ]}
      />

      {/* 3. Shared-Element Animated Tabs (layoutId) */}
      <Panel padding="md">
        <div className="pg-section-head">
          <h2>AnimatedTabs (Framer Motion layoutId Spring Pill)</h2>
          <MonoLabel>@vsforce/next-kit/motion</MonoLabel>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem", alignItems: "flex-start" }}>
          <AnimatedTabs
            activeId={pricingTab}
            onChange={setPricingTab}
            tabs={[
              { id: "desktop", label: "Desktop Overlay" },
              { id: "voice", label: "Live Voice" },
              { id: "agents", label: "Computer Use" },
              { id: "privacy", label: "Local Privacy" },
            ]}
          />
          <BodyText>
            {pricingTab === "desktop" &&
              "Floats gracefully above macOS and Windows apps with zero clutter and instant pause controls."}
            {pricingTab === "voice" &&
              "Streams live audio directly through Web Audio AnalyserNode with damped, non-clipping visuals."}
            {pricingTab === "agents" &&
              "Switches smoothly between Guide annotations and Autonomous Cursor actions with safety checkpoints."}
            {pricingTab === "privacy" &&
              "One-click vision pause and explicit confirmation pills before sensitive system actions."}
          </BodyText>
        </div>
      </Panel>

      {/* 4. SpotlightCard + StaggerGrid */}
      <div>
        <div className="pg-section-head">
          <h2>SpotlightCard + StaggerGrid (0-rerender pointer tracking)</h2>
          <button
            type="button"
            className="nk-btn nk-btn--sm"
            onClick={() => setStaggerNonce((n) => n + 1)}
          >
            <RotateCcw size={13} /> Replay Stagger
          </button>
        </div>

        <StaggerGrid key={staggerNonce}>
          {[
            {
              tag: "01 · Performance",
              title: "MotionValue Spotlight",
              desc: "Tracks your pointer smoothly without triggering a single React re-render.",
            },
            {
              tag: "02 · Physics",
              title: "Interruptible Springs",
              desc: "Natural spring damping on magnetic buttons, tabs, and reveal transitions.",
            },
            {
              tag: "03 · Bundle",
              title: "LazyMotion Ready",
              desc: "Ships with domAnimation feature splitting and respects prefers-reduced-motion.",
            },
          ].map((card) => (
            <StaggerItem key={card.title}>
              <SpotlightCard>
                <MonoLabel>{card.tag}</MonoLabel>
                <h3 style={{ margin: "0.45rem 0 0.35rem", fontFamily: "var(--nk-font-display)", fontSize: "1.02rem" }}>
                  {card.title}
                </h3>
                <BodyText style={{ fontSize: "0.84rem" }}>{card.desc}</BodyText>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      {/* 5. Curated Font Pairings & Live Type Scale */}
      <Panel padding="md">
        <div className="pg-section-head">
          <h2>Curated Font Pairings — Click to Apply Live Across Entire Kit</h2>
          <Badge tone="accent">{currentPreset.name}</Badge>
        </div>

        <div className="pg-grid-3" style={{ marginBottom: "1.25rem" }}>
          {FONT_PRESETS.map((preset) => {
            const selected = preset.id === activeFont;
            return (
              <div
                key={preset.id}
                className="nk-panel nk-pad--sm"
                style={{
                  borderColor: selected ? "var(--nk-border-accent)" : "var(--nk-border-subtle)",
                  background: selected ? "var(--nk-bg-surface)" : "var(--nk-bg-base)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.55rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.4rem" }}>
                  <strong style={{ fontSize: "0.86rem" }}>{preset.name}</strong>
                  <button
                    type="button"
                    className="nk-icon-btn"
                    onClick={() => copyFontSnippet(preset.id)}
                    aria-label={`Copy ${preset.name} CSS snippet`}
                    title="Copy Google Fonts + CSS tokens"
                  >
                    {copiedId === preset.id ? (
                      <Check size={13} color="var(--nk-status-success)" />
                    ) : (
                      <Copy size={13} />
                    )}
                  </button>
                </div>

                <div
                  style={{
                    fontFamily: preset.displayStack,
                    fontSize: "1.45rem",
                    lineHeight: 1.15,
                    color: "var(--nk-text-primary)",
                  }}
                >
                  NextDive Studio
                </div>

                <div style={{ fontFamily: preset.bodyStack, fontSize: "0.78rem", color: "var(--nk-text-muted)" }}>
                  {preset.vibe}
                </div>

                <div style={{ fontFamily: preset.monoStack, fontSize: "0.7rem", color: "var(--nk-text-subtle)" }}>
                  {preset.displayLabel} · {preset.bodyLabel} · {preset.monoLabel}
                </div>

                <button
                  type="button"
                  className={`nk-btn nk-btn--sm ${selected ? "nk-btn--primary" : ""}`}
                  style={{ marginTop: "auto" }}
                  onClick={() => onSelectFont(preset.id)}
                >
                  {selected ? "Active Font" : "Apply Pairing"}
                </button>
              </div>
            );
          })}
        </div>

        {/* Live Type Specimen */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.85rem",
            paddingTop: "1rem",
            borderTop: "1px solid var(--nk-border-subtle)",
          }}
        >
          <MonoLabel>LIVE TYPE SPECIMEN — {currentPreset.displayLabel} / {currentPreset.bodyLabel} / {currentPreset.monoLabel}</MonoLabel>
          <DisplayHeading>Control your desktop at the speed of voice.</DisplayHeading>
          <SectionHeading>Section heading with calm typographic hierarchy</SectionHeading>
          <LeadText>
            Lead paragraph calibrated to a comfortable 60ch reading measure for landing pages and product docs.
          </LeadText>
          <BodyText>
            Body copy stays crisp and readable in both Soft White and Soft Black themes without eye strain.
          </BodyText>
          <MonoLabel>const kit = "@vsforce/next-kit"; // 13px monospace telemetry &amp; code</MonoLabel>
        </div>
      </Panel>
    </div>
  );
};
