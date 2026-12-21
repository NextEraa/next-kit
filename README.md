# next-kit

Modular React + TypeScript UI component library and interactive showcase built for **NextDive** — featuring soft monochrome **Light (`#FFFFFF`)** and **Dark (`#0B0B0D`)** themes (`data-nk-theme="light" | "dark"`).

## Packages

- **`packages/next-kit` (`@vsforce/next-kit`)** — Tree-shakeable component library with subpath exports (`./chat`, `./voice`, `./dev`, `./agent`, `./styles.css`) and three-layer CSS tokens (`tokens.css`).
- **`apps/playground` (`@vsforce/next-kit-playground`)** — Interactive Vite + React showcase & testbed with mock AI streaming, real Web Audio API microphone testing, live code-to-preview editing, and agent pipeline simulation.

## Modules

1. **AI Chat Interface (`@vsforce/next-kit/chat`)**: `AIChatInterface`, `ChatMessage`, `StreamingText`, `MarkdownRenderer`, `ToolCallCard`, `ThinkingIndicator`, `MessageActions`, `PromptComposer`
2. **Voice Interaction UI (`@vsforce/next-kit/voice`)**: `useVoiceEngine` (real `getUserMedia` + `AnalyserNode` + `SpeechSynthesis` + `SpeechRecognition`), `AudioLevelBars`, `MicrophoneButton`, `VoiceStateBadge`, `RealtimeWaveform`, `VoiceAvatar`, `VoiceInteractionPanel`
3. **Developer Components (`@vsforce/next-kit/dev`)**: `FileExplorer`, `CodeEditor`, `TerminalPanel`, `DiffViewer`, `CodeGenerationPanel`, `LivePreview`
4. **AI Agent Components (`@vsforce/next-kit/agent`)**: `AgentCard`, `AgentStatusBadge`, `WorkflowCanvas`, `TaskProgress`, `ToolExecutionTimeline`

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
