import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, RotateCcw, Sparkles } from "lucide-react";
import {
  AccordionFAQ,
  AnimatedCounter,
  AnimatedTabs,
  Badge,
  BeforeAfterSlider,
  BentoFeatureGrid,
  BlurTextReveal,
  BodyText,
  CTASection,
  DisplayHeading,
  FONT_PRESETS,
  FloatingNavbar,
  ImageRevealCurtain,
  InfiniteMarquee,
  KbdShortcut,
  LeadText,
  MagneticButton,
  MonoLabel,
  Panel,
  ParallaxImageCard,
  PricingCards,
  ScrollTiltShowcase,
  SectionHeading,
  SpotlightCard,
  StaggerGrid,
  StaggerItem,
  StickyScrollShowcase,
  TestimonialGrid,
  WordRotate,
  type FontPresetId,
} from "@nexteraa/next-kit";

interface WebsiteMotionLabProps {
  activeFont: FontPresetId;
  onSelectFont: (id: FontPresetId) => void;
}

const BASE = import.meta.env.BASE_URL;
const IMG_DARK = `${BASE}images/hero-desktop-dark.png`;
const IMG_LIGHT = `${BASE}images/hero-desktop-light.png`;
const IMG_ORB = `${BASE}images/orb-studio.png`;
const IMG_LOGO = `${BASE}images/logo.png`;

export const WebsiteMotionLab: React.FC<WebsiteMotionLabProps> = ({
  activeFont,
  onSelectFont,
}) => {
  const [heroNonce, setHeroNonce] = useState(0);
  const [staggerNonce, setStaggerNonce] = useState(0);
  const [navActive, setNavActive] = useState("product");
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
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      {/* 1. Floating Website Navbar Preview */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <FloatingNavbar
          brandName="NextEraa"
          logoSrc={IMG_LOGO}
          activeId={navActive}
          onSelect={setNavActive}
          links={[
            { id: "product", label: "Product" },
            { id: "overlay", label: "Overlay" },
            { id: "pricing", label: "Pricing" },
            { id: "docs", label: "Docs" },
          ]}
          ctaLabel="Get Desktop App"
        />
      </div>

      {/* 2. Website Hero Motion Preview */}
      <Panel padding="lg" variant="glow">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
          <Badge tone="neutral">
            <Sparkles size={12} /> Scroll &amp; Motion Website Showcase
          </Badge>
          <button
            type="button"
            className="nk-btn nk-btn--sm"
            onClick={() => setHeroNonce((n) => n + 1)}
          >
            <RotateCcw size={13} /> Replay Hero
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
            Scroll down to feel 3D perspective tilt, parallax media frames, curtain reveals,
            Light/Dark scrub comparisons, sticky split narratives, and spring-driven pricing &amp; FAQ blocks.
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

      {/* 3. Scroll-Driven 3D Perspective Product Showcase */}
      <section>
        <div className="pg-section-head">
          <h2>ScrollTiltShowcase (Scroll down for 3D perspective flatten)</h2>
          <MonoLabel>useScroll + useTransform + useSpring</MonoLabel>
        </div>
        <ScrollTiltShowcase
          src={IMG_DARK}
          alt="NextEraa soft black desktop workspace with frosted cloud orb"
          caption="NextEraa Desktop Overlay — Soft Black Matte Surface + Floating Cloud Orb"
        />
      </section>

      {/* 4. Scroll-Triggered Animated Metric Counters */}
      <section className="pg-grid-3">
        <AnimatedCounter value={14} suffix="ms" label="Average audio-to-visual frame latency" />
        <AnimatedCounter value={99.9} decimals={1} suffix="%" label="Local privacy with one-click vision pause" />
        <AnimatedCounter value={42} suffix="+" label="Modular React + Framer Motion components" />
      </section>

      {/* 5. Infinite Feature Marquee */}
      <InfiniteMarquee
        items={[
          "Real-time Screen Vision",
          "Floating Cloud Orb",
          "Autonomous AI Cursor",
          "Inline Safety Checkpoints",
          "Light & Dark Monochrome",
          "60fps Web Audio FFT",
          "Scroll 3D Tilt Showcase",
          "Sticky Split Narrative",
        ]}
      />

      {/* 6. Interactive Light vs Dark Theme Scrub Slider */}
      <section>
        <div className="pg-section-head">
          <h2>BeforeAfterSlider — Drag to Compare Soft Light vs Soft Dark</h2>
          <MonoLabel>Pointer + Arrow Keys</MonoLabel>
        </div>
        <BeforeAfterSlider
          beforeSrc={IMG_LIGHT}
          afterSrc={IMG_DARK}
          beforeLabel="Soft White (Light)"
          afterLabel="Soft Black (Dark)"
        />
      </section>

      {/* 7. Sticky Split-Screen Scroll Narrative */}
      <section>
        <div className="pg-section-head">
          <h2>StickyScrollShowcase — Scroll or Click Steps</h2>
          <MonoLabel>onViewportEnter + AnimatePresence</MonoLabel>
        </div>
        <StickyScrollShowcase
          steps={[
            {
              id: "s-dark",
              eyebrow: "Vision & Overlay",
              title: "Floats calmly over every native app",
              description:
                "No bulky sidebars blocking your workspace. NextEraa stays tucked into a whisper-quiet frosted bar until you speak or press Ctrl + Space.",
              imageSrc: IMG_DARK,
              imageAlt: "Dark desktop workspace overlay",
            },
            {
              id: "s-light",
              eyebrow: "Adaptive Surface",
              title: "Native Soft White & Soft Black parity",
              description:
                "Every token, shadow, canvas waveform, and cloud orb adapts seamlessly to your OS light or dark appearance.",
              imageSrc: IMG_LIGHT,
              imageAlt: "Light desktop workspace overlay",
            },
            {
              id: "s-orb",
              eyebrow: "Real-Time Voice",
              title: "Speak mid-action to steer or pause",
              description:
                "Interrupt naturally while the cursor moves. Damped orbital cloud visuals breathe smoothly with real microphone levels.",
              imageSrc: IMG_ORB,
              imageAlt: "Frosted voice orb studio render",
            },
          ]}
        />
      </section>

      {/* 8. Parallax Media Card + Editorial Curtain Reveal */}
      <section className="pg-grid-2">
        <div>
          <div className="pg-section-head">
            <h2>ParallaxImageCard (Scroll-linked)</h2>
          </div>
          <ParallaxImageCard
            src={IMG_ORB}
            alt="Frosted translucent cloud orb"
            eyebrow="REAL-TIME AUDIO"
            title="Damped Frosted Cloud Orb"
            description="Subtle scroll parallax inside a clipped architectural frame."
            height={300}
          />
        </div>
        <div>
          <div className="pg-section-head">
            <h2>ImageRevealCurtain (Viewport clip-path)</h2>
          </div>
          <ImageRevealCurtain
            src={IMG_LIGHT}
            alt="NextEraa light workspace render"
            caption="Smooth GPU clip-path curtain reveal when scrolled into view."
          />
        </div>
      </section>

      {/* 9. Asymmetric Website Bento Grid with Images */}
      <section>
        <div className="pg-section-head">
          <h2>BentoFeatureGrid (Asymmetric 3-column with Spotlight)</h2>
        </div>
        <BentoFeatureGrid
          items={[
            {
              id: "b1",
              eyebrow: "01 · DESKTOP OVERLAY",
              title: "Zero-clutter floating workspace",
              description: "Command bar, active window context pill, and autonomous cursor stay aligned in monochrome harmony.",
              imageSrc: IMG_DARK,
              span: 2,
            },
            {
              id: "b2",
              eyebrow: "02 · VOICE ORB",
              title: "Frosted cloud acoustics",
              description: "Never clips at peak volume. Smooth exponential damping keeps motion serene.",
              imageSrc: IMG_ORB,
              span: 1,
            },
            {
              id: "b3",
              eyebrow: "03 · SAFETY",
              title: "Confirmation checkpoints",
              description: "Destructive actions pause automatically with an inline Allow / Deny pill before clicking.",
              span: 1,
            },
            {
              id: "b4",
              eyebrow: "04 · DUAL THEME",
              title: "Crisp Light & Dark out of the box",
              description: "Switch themes with a single data-nk-theme attribute across every React and Canvas component.",
              imageSrc: IMG_LIGHT,
              span: 2,
            },
          ]}
        />
      </section>

      {/* 10. Animated Tabs + StaggerGrid */}
      <Panel padding="md">
        <div className="pg-section-head">
          <h2>AnimatedTabs + StaggerGrid</h2>
          <button
            type="button"
            className="nk-btn nk-btn--sm"
            onClick={() => setStaggerNonce((n) => n + 1)}
          >
            <RotateCcw size={13} /> Replay Stagger
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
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
          <StaggerGrid key={staggerNonce}>
            {[
              { tag: "01 · Performance", title: "MotionValue Spotlight", desc: "Zero React re-renders during pointer tracking." },
              { tag: "02 · Physics", title: "Interruptible Springs", desc: "Tactile spring damping on buttons, tabs, and reveals." },
              { tag: "03 · Bundle", title: "LazyMotion domAnimation", desc: "Small bundle footprint with reduced-motion support." },
            ].map((card) => (
              <StaggerItem key={card.title}>
                <SpotlightCard>
                  <MonoLabel>{card.tag}</MonoLabel>
                  <h3 style={{ margin: "0.45rem 0 0.35rem", fontFamily: "var(--nk-font-display)", fontSize: "1rem" }}>
                    {card.title}
                  </h3>
                  <BodyText style={{ fontSize: "0.84rem" }}>{card.desc}</BodyText>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </Panel>

      {/* 11. Pricing Cards */}
      <section>
        <div className="pg-section-head">
          <h2>PricingCards (Animated Billing Switch)</h2>
        </div>
        <PricingCards
          tiers={[
            {
              id: "starter",
              name: "Starter",
              description: "For solo builders exploring voice & overlay workflows.",
              monthlyPrice: 0,
              yearlyPrice: 0,
              features: ["All core UI components", "Light & Dark themes", "Local mic FFT visualizer"],
              ctaLabel: "Start Free",
            },
            {
              id: "pro",
              name: "Pro",
              description: "Full Skydive-class desktop automation & priority latency.",
              monthlyPrice: 24,
              yearlyPrice: 19,
              featured: true,
              features: ["Unlimited Guide & Act sessions", "Autonomous AI cursor", "Inline safety checkpoints", "Custom MCP integrations"],
              ctaLabel: "Upgrade to Pro",
            },
            {
              id: "team",
              name: "Team",
              description: "Shared workflows, audit trails, and workspace controls.",
              monthlyPrice: 59,
              yearlyPrice: 49,
              features: ["Everything in Pro", "Shared agent presets", "SSO & workspace policy", "Dedicated support"],
              ctaLabel: "Contact Sales",
            },
          ]}
        />
      </section>

      {/* 12. Testimonials + FAQ Accordion */}
      <section>
        <div className="pg-section-head">
          <h2>TestimonialGrid</h2>
        </div>
        <TestimonialGrid
          items={[
            {
              id: "t1",
              quote: "Having a calm monochrome overlay that actually respects screen space changed how we demo and ship desktop workflows.",
              author: "Selin Kaya",
              role: "Design Engineer",
              initials: "SK",
            },
            {
              id: "t2",
              quote: "Every scroll animation uses MotionValues without jank — we dropped @nexteraa/next-kit/motion straight into our launch page.",
              author: "Mert Demir",
              role: "Frontend Lead",
              initials: "MD",
            },
            {
              id: "t3",
              quote: "The Light and Dark theme parity across both React panels and Canvas audio visualizers saved us weeks of polish.",
              author: "Elif Arslan",
              role: "Product Founder",
              initials: "EA",
            },
          ]}
        />
      </section>

      <section>
        <div className="pg-section-head">
          <h2>AccordionFAQ</h2>
        </div>
        <AccordionFAQ
          items={[
            {
              id: "q1",
              question: "Can I import only the website Framer Motion components?",
              answer: "Yes. Import directly from @nexteraa/next-kit/motion with tree-shaking and LazyMotion domAnimation included.",
            },
            {
              id: "q2",
              question: "Do all components work in both Soft White and Soft Black themes?",
              answer: "Every component—including Canvas audio visualizers, scroll showcases, and pricing cards—automatically adapts via data-nk-theme='light' or 'dark'.",
            },
            {
              id: "q3",
              question: "How do I switch fonts across my site?",
              answer: "Call applyFontPreset('editorial-tech') or copy any of the 5 curated Google Fonts CSS token snippets below.",
            },
          ]}
        />
      </section>

      {/* 13. Closing CTA Section */}
      <CTASection
        headline="Ready to ship your NextEraa landing page?"
        subtitle="Drop in modular Framer Motion blocks, scroll showcases, and curated typography in minutes."
      />

      {/* 14. Curated Font Pairings & Live Type Scale */}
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

                <div style={{ fontFamily: preset.displayStack, fontSize: "1.45rem", lineHeight: 1.15 }}>
                  NextEraa Studio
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
          <MonoLabel>const kit = "@nexteraa/next-kit"; // 13px monospace telemetry &amp; code</MonoLabel>
        </div>
      </Panel>
    </div>
  );
};
