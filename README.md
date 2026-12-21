<p align="center">
  <img src="apps/playground/public/images/logo.png" width="112" height="112" alt="NextDive logo" />
</p>

<h1 align="center">next-kit</h1>

<p align="center">
  <strong>Modular React + TypeScript UI component library &amp; interactive showcase for NextDive.</strong><br/>
  Skydive-class Desktop Overlay · Real Web Audio Voice UI · Framer Motion Website Primitives · Soft Light &amp; Dark Themes
</p>

<p align="center">
  <a href="https://nexteraa.github.io/next-kit/"><strong>Live Interactive Playground</strong></a> ·
  <a href="#modules">Modules</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="LICENSE">All Rights Reserved</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-All%20Rights%20Reserved-18181B?style=flat-square" alt="All Rights Reserved" />
  <img src="https://img.shields.io/badge/Themes-Soft%20Light%20%26%20Dark-3F3F46?style=flat-square" alt="Light & Dark Themes" />
  <img src="https://img.shields.io/badge/React-19%20%2B%20TypeScript-52525B?style=flat-square" alt="React + TypeScript" />
  <img src="https://img.shields.io/badge/Motion-Framer%20Motion-71717A?style=flat-square" alt="Framer Motion" />
</p>

<p align="center">
  <img src="apps/playground/public/images/hero-desktop-dark.png" alt="NextDive Dark Desktop Overlay Showcase" width="100%" />
</p>

---

## Visual Preview

| Soft Black (Dark) | Soft White (Light) |
| --- | --- |
| ![Dark desktop](apps/playground/public/images/hero-desktop-dark.png) | ![Light desktop](apps/playground/public/images/hero-desktop-light.png) |

<p align="center">
  <img src="apps/playground/public/images/orb-studio.png" alt="NextDive Frosted Voice Orb" width="100%" />
</p>

---

## Modules

Every module is tree-shakeable with dedicated ESM/CJS subpath exports and `.d.ts` definitions:

| Module | Subpath | Key Components |
| --- | --- | --- |
| **Skydive Desktop Overlay** | `@vsforce/next-kit/overlay` | `FloatingControlBar`, `AICursorOverlay`, `ScreenAnnotationOverlay`, `ActionConfirmationPill`, `ScreenContextPill`, `LiveSteeringFeed` |
| **Voice Interaction UI** | `@vsforce/next-kit/voice` | `useVoiceEngine` (real Web Audio API mic + FFT), `DesktopAssistantWidget`, `VoiceAvatar` (live dual-layer 6-lobe morphing orb), `AudioLevelBars`, `MicrophoneButton`, `RealtimeWaveform`, `VoiceStateBadge`, `VoiceInteractionPanel` |
| **Website Framer Motion** | `@vsforce/next-kit/motion` | `MotionProvider` (`LazyMotion` + `domAnimation`), `ScrollTiltShowcase`, `BeforeAfterSlider`, `StickyScrollShowcase`, `ParallaxImageCard`, `ImageRevealCurtain`, `BentoFeatureGrid`, `FloatingNavbar`, `BlurTextReveal`, `WordRotate`, `MagneticButton`, `SpotlightCard`, `AnimatedTabs`, `StaggerGrid`, `AnimatedCounter`, `PricingCards`, `AccordionFAQ`, `TestimonialGrid`, `CTASection`, `ScrollProgressBar`, `InfiniteMarquee` |
| **Typography & Fonts** | `@vsforce/next-kit/typography` | `FONT_PRESETS` (5 curated pairings), `applyFontPreset`, `DisplayHeading`, `SectionHeading`, `LeadText`, `BodyText`, `MonoLabel`, `KbdShortcut` |
| **AI Chat Interface** | `@vsforce/next-kit/chat` | `AIChatInterface`, `ChatMessage`, `StreamingText`, `MarkdownRenderer`, `ToolCallCard`, `ThinkingIndicator`, `MessageActions`, `PromptComposer` |
| **Developer IDE** | `@vsforce/next-kit/dev` | `FileExplorer`, `CodeEditor`, `TerminalPanel`, `DiffViewer`, `CodeGenerationPanel`, `LivePreview` |
| **AI Agents** | `@vsforce/next-kit/agent` | `AgentCard`, `AgentStatusBadge`, `WorkflowCanvas`, `TaskProgress`, `ToolExecutionTimeline` |

---

## Quick Start (Internal Development)

```bash
pnpm install
pnpm dev        # Launch interactive showcase & component catalog
pnpm typecheck  # Strict TypeScript check across library + playground
pnpm test       # Run Vitest component suite
pnpm build      # Build library (ESM/CJS/d.ts/CSS) + production playground
```

---

## License & Copyright Notice

> [!CAUTION]
> **Proprietary — All Rights Reserved.**  
> Copyright © 2026 **NextEra (`NextEraa`)**. This repository and its hosted preview are made visible strictly for preview purposes prior to official product launch. **No permission or license is granted** to copy, modify, redistribute, or use any code, component, logo, or visual asset in any personal or commercial project without prior written authorization. See [LICENSE](LICENSE) for full legal terms.
