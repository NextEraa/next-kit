# next-kit

Modular React + TypeScript UI component library and interactive showcase built for **NextDive** — featuring soft monochrome **Light (`#FFFFFF`)** and **Dark (`#0B0B0D`)** themes (`data-nk-theme="light" | "dark"`).

## Packages

- **`packages/next-kit` (`@vsforce/next-kit`)** — Tree-shakeable component library with subpath exports (`./chat`, `./voice`, `./dev`, `./agent`, `./styles.css`) and three-layer CSS tokens (`tokens.css`).
- **`apps/playground` (`@vsforce/next-kit-playground`)** — Interactive Vite + React showcase & testbed with mock AI streaming, real Web Audio API microphone testing, live code-to-preview editing, and agent pipeline simulation.

## Modules

1. **Skydive Desktop Overlay (`@vsforce/next-kit/overlay`)**: `FloatingControlBar`, `AICursorOverlay`, `ScreenAnnotationOverlay`, `ActionConfirmationPill`, `ScreenContextPill`, `LiveSteeringFeed`
2. **Website Framer Motion (`@vsforce/next-kit/motion`)**: `MotionProvider` (`LazyMotion` + `domAnimation`), `BlurTextReveal`, `WordRotate`, `MagneticButton`, `SpotlightCard`, `AnimatedTabs`, `StaggerGrid`, `StaggerItem`, `ScrollProgressBar`, `InfiniteMarquee`
3. **Typography & Font Pairings (`@vsforce/next-kit/typography`)**: `FONT_PRESETS` (5 curated pairings: Swiss Minimal, Editorial Tech, Geometric Studio, Soft Humanist, Neo Grotesque), `applyFontPreset`, `DisplayHeading`, `SectionHeading`, `LeadText`, `BodyText`, `MonoLabel`, `KbdShortcut`
4. **Voice Interaction UI (`@vsforce/next-kit/voice`)**: `useVoiceEngine`, `DesktopAssistantWidget`, `AudioLevelBars`, `MicrophoneButton`, `VoiceStateBadge`, `RealtimeWaveform`, `VoiceAvatar`, `VoiceInteractionPanel`
5. **AI Chat Interface (`@vsforce/next-kit/chat`)**: `AIChatInterface`, `ChatMessage`, `StreamingText`, `MarkdownRenderer`, `ToolCallCard`, `ThinkingIndicator`, `MessageActions`, `PromptComposer`
6. **Developer Components (`@vsforce/next-kit/dev`)**: `FileExplorer`, `CodeEditor`, `TerminalPanel`, `DiffViewer`, `CodeGenerationPanel`, `LivePreview`
7. **AI Agent Components (`@vsforce/next-kit/agent`)**: `AgentCard`, `AgentStatusBadge`, `WorkflowCanvas`, `TaskProgress`, `ToolExecutionTimeline`

## Quick Start

```bash
pnpm install
pnpm dev        # Launch interactive showcase playground
pnpm build      # Build @vsforce/next-kit (ESM/CJS/d.ts/CSS) + playground
pnpm test       # Run Vitest component suite
```

## Usage

```tsx
import "@vsforce/next-kit/styles.css";
import { VoiceInteractionPanel, useVoiceEngine } from "@vsforce/next-kit/voice";

export function VoiceDemo() {
  const voice = useVoiceEngine({ sensitivity: 1.5 });
  return <VoiceInteractionPanel engine={voice} avatarMode="orb" />;
}
```
