import type {
  AgentCardData,
  ChatMessageData,
  EditorFileTab,
  FileNode,
  TaskStepItem,
  TimelineToolEvent,
  WorkflowEdgeData,
  WorkflowNodeData,
} from "@vsforce/next-kit";

export const MOCK_FILE_TREE: FileNode[] = [
  {
    id: "root",
    name: "my-nextdive-app",
    path: "my-nextdive-app",
    kind: "folder",
    children: [
      {
        id: "src",
        name: "src",
        path: "src",
        kind: "folder",
        children: [
          {
            id: "components",
            name: "components",
            path: "src/components",
            kind: "folder",
            children: [
              {
                id: "hero",
                name: "Home.tsx",
                path: "src/components/Home.tsx",
                kind: "file",
                gitStatus: "M",
              },
              {
                id: "voice",
                name: "VoiceOrb.tsx",
                path: "src/components/VoiceOrb.tsx",
                kind: "file",
                gitStatus: "A",
              },
            ],
          },
          {
            id: "preview",
            name: "preview.html",
            path: "src/preview.html",
            kind: "file",
            gitStatus: "M",
          },
        ],
      },
      {
        id: "pkg",
        name: "package.json",
        path: "package.json",
        kind: "file",
      },
    ],
  },
];

export const INITIAL_EDITOR_FILES: EditorFileTab[] = [
  {
    path: "src/components/Home.tsx",
    name: "Home.tsx",
    language: "tsx",
    content: `import { VoiceAvatar, AudioLevelBars, useVoiceEngine } from "@vsforce/next-kit/voice";

export default function Home() {
  const voice = useVoiceEngine({ sensitivity: 1.4 });

  return (
    <main className="nextdive-stage">
      <h1>Turn your ideas into reality.</h1>
      <p>The next-generation AI IDE for builders, dreamers, and creators.</p>
      <VoiceAvatar state={voice.state} level={voice.level} onClick={voice.toggleMic} />
      <AudioLevelBars bands={voice.bands} columns={14} rows={8} />
    </main>
  );
}`,
  },
  {
    path: "src/preview.html",
    name: "preview.html",
    language: "html",
    content: `<!doctype html>
<html>
  <head>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        color: #f8f7ff;
        background:
          radial-gradient(circle at 50% 25%, rgba(139, 92, 246, 0.42), transparent 55%),
          radial-gradient(circle at 80% 85%, rgba(34, 211, 238, 0.2), transparent 50%),
          #1B182C;
      }
      .card {
        text-align: center;
        padding: 36px 28px;
        border-radius: 18px;
        background: rgba(27, 24, 44, 0.72);
        border: 1px solid rgba(139, 92, 246, 0.45);
        box-shadow: 0 0 40px rgba(139, 92, 246, 0.25);
        max-width: 380px;
      }
      .logo {
        width: 48px; height: 48px; margin: 0 auto 14px;
        border-radius: 14px; display: grid; place-items: center;
        font-weight: 800; font-size: 22px;
        background: linear-gradient(135deg, #38bdf8, #8b5cf6);
        box-shadow: 0 0 24px rgba(139, 92, 246, 0.6);
      }
      h1 { font-size: 26px; letter-spacing: -0.02em; margin-bottom: 8px; }
      h1 span { color: #a78bfa; }
      p { font-size: 13px; color: #b2accf; margin-bottom: 18px; line-height: 1.5; }
      button {
        padding: 10px 20px; border-radius: 999px; border: 0;
        color: #fff; font-weight: 600; cursor: pointer;
        background: linear-gradient(135deg, #8b5cf6, #6d28d9);
        box-shadow: 0 6px 20px rgba(139, 92, 246, 0.45);
      }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="logo">N</div>
      <h1>Next<span>Dive</span></h1>
      <p>Build. Innovate. Explore.<br/>Edit src/preview.html in CodeEditor to see live updates.</p>
      <button onclick="this.textContent='Launched!'">Get Started</button>
    </div>
  </body>
</html>`,
  },
  {
    path: "src/components/VoiceOrb.tsx",
    name: "VoiceOrb.tsx",
    language: "tsx",
    content: `import { VoiceInteractionPanel, useVoiceEngine } from "@vsforce/next-kit/voice";

export function VoiceOrbDemo() {
  const engine = useVoiceEngine({ bandCount: 24, lang: "tr-TR" });
  return <VoiceInteractionPanel engine={engine} avatarMode="orb" />;
}`,
  },
  {
    path: "package.json",
    name: "package.json",
    language: "json",
    content: `{
  "name": "my-nextdive-app",
  "version": "1.0.0",
  "dependencies": {
    "@vsforce/next-kit": "^0.1.0",
    "react": "^19.0.0"
  }
}`,
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessageData[] = [
  {
    id: "m1",
    role: "user",
    content: "NextDive için gerçek zamanlı mikrofon seviyesine tepki veren Voice Mode bileşeni oluştur.",
    timestamp: "01:12",
  },
  {
    id: "m2",
    role: "assistant",
    timestamp: "01:12",
    thinking: {
      mode: "done",
      durationSec: 1.3,
      trace:
        "1. Inspecting @vsforce/next-kit token palette (#1B182C Deep Space, #8B5CF6 Neon Purple).\n2. Binding Web Audio AnalyserNode FFT bands to AudioLevelBars and VoiceAvatar.\n3. Adding SpeechSynthesis fallback so voice states work without mic permission.",
    },
    toolCalls: [
      {
        id: "tc1",
        name: "read_design_tokens",
        status: "success",
        durationMs: 42,
        args: { path: "packages/next-kit/src/styles/tokens.css" },
        result: "{ bgBase: '#1B182C', accent: '#8B5CF6', accentCyan: '#22D3EE' }",
      },
      {
        id: "tc2",
        name: "write_component",
        status: "success",
        durationMs: 118,
        args: { file: "src/voice/VoiceInteractionPanel.tsx" },
        result: "Exported VoiceInteractionPanel, VoiceAvatar, AudioLevelBars, RealtimeWaveform",
      },
    ],
    content: `Hazır! **@vsforce/next-kit/voice** altına gerçek Web Audio API destekli ses bileşenlerini ekledim:

- **AudioLevelBars**: Ses seviyesine göre canlanan LED kutucukları
- **VoiceAvatar**: Canlı frekans şeritli orbital AI avatarı
- **RealtimeWaveform**: 60fps canvas dalga formu

\`\`\`tsx
import { VoiceInteractionPanel, useVoiceEngine } from "@vsforce/next-kit/voice";

export function StudioVoice() {
  const voice = useVoiceEngine({ sensitivity: 1.5 });
  return <VoiceInteractionPanel engine={voice} avatarMode="orb" />;
}
\`\`\``,
  },
];

export const MOCK_DIFF_BEFORE = `export function VoiceMeter({ level }: { level: number }) {
  return (
    <div className="meter">
      <div style={{ width: \`\${level * 100}%\` }} />
    </div>
  );
}`;

export const MOCK_DIFF_AFTER = `export function VoiceMeter({ bands }: { bands: number[] }) {
  return (
    <AudioLevelBars
      bands={bands}
      columns={14}
      rows={8}
      className="nextdive-eq"
    />
  );
}`;

export const MOCK_GENERATED_CODE = `import { useVoiceEngine, RealtimeWaveform, VoiceStateBadge } from "@vsforce/next-kit/voice";

export function LiveAudioHUD() {
  const voice = useVoiceEngine({ bandCount: 24, sensitivity: 1.6 });

  return (
    <section className="nk-panel nk-panel--glow nk-pad--md">
      <VoiceStateBadge state={voice.state} liveMic={voice.micActive} />
      <RealtimeWaveform bands={voice.bands} state={voice.state} height={64} />
    </section>
  );
}`;

export const INITIAL_AGENTS: AgentCardData[] = [
  {
    id: "planner",
    name: "Architect Agent",
    role: "Spec & Token Planner",
    model: "NextDive Ultra",
    status: "completed",
    currentTask: "Mapped Deep Space (#1B182C) & Neon Purple (#8B5CF6) tokens across 4 modules.",
    progress: 100,
    tokensUsed: 4820,
    latencyMs: 640,
  },
  {
    id: "coder",
    name: "Builder Agent",
    role: "UI Component Synthesis",
    model: "NextDive Coder 2.5",
    status: "running",
    currentTask: "Streaming AudioLevelBars + Web Audio AnalyserNode bindings...",
    progress: 72,
    tokensUsed: 12450,
    latencyMs: 410,
  },
  {
    id: "verifier",
    name: "QA Verifier",
    role: "Typecheck & A11y Audit",
    model: "NextDive Fast",
    status: "waiting",
    currentTask: "Queued to run Vitest component assertions and keyboard focus checks.",
    progress: 20,
    tokensUsed: 1190,
    latencyMs: 185,
  },
];

export const INITIAL_WF_NODES: WorkflowNodeData[] = [
  { id: "n1", label: "Voice / Prompt", kind: "trigger", status: "completed", subtitle: "User intent", x: 24, y: 110 },
  { id: "n2", label: "Architect", kind: "agent", status: "completed", subtitle: "Design spec", x: 235, y: 40 },
  { id: "n3", label: "MCP Context", kind: "tool", status: "completed", subtitle: "Workspace AST", x: 235, y: 180 },
  { id: "n4", label: "Builder Agent", kind: "agent", status: "running", subtitle: "TSX + CSS", x: 455, y: 110 },
  { id: "n5", label: "Live Preview", kind: "output", status: "waiting", subtitle: "Sandbox + Tests", x: 675, y: 110 },
];

export const INITIAL_WF_EDGES: WorkflowEdgeData[] = [
  { id: "e1", from: "n1", to: "n2", active: false },
  { id: "e2", from: "n1", to: "n3", active: false },
  { id: "e3", from: "n2", to: "n4", active: true },
  { id: "e4", from: "n3", to: "n4", active: true },
  { id: "e5", from: "n4", to: "n5", active: true },
];

export const INITIAL_TASK_STEPS: TaskStepItem[] = [
  { id: "s1", label: "Resolve semantic design tokens", detail: "tokens.css -> primitive, semantic, component layers", status: "completed", duration: "0.4s" },
  { id: "s2", label: "Wire Web Audio AnalyserNode", detail: "Real microphone FFT bands + SpeechSynthesis demo fallback", status: "completed", duration: "1.1s" },
  { id: "s3", label: "Generate Developer & Agent modules", detail: "CodeEditor, DiffViewer, LivePreview, WorkflowCanvas", status: "running", duration: "1.8s" },
  { id: "s4", label: "Verify library bundle & unit tests", detail: "tsup ESM/CJS/d.ts + Vitest", status: "pending" },
];

export const INITIAL_TIMELINE_EVENTS: TimelineToolEvent[] = [
  {
    id: "ev1",
    toolName: "scan_workspace_tree",
    agentName: "Architect",
    status: "success",
    timestamp: "01:14:02",
    durationMs: 68,
    input: { root: "packages/next-kit", depth: 3 },
    output: "Found 4 module directories: chat, voice, dev, agent",
  },
  {
    id: "ev2",
    toolName: "generate_token_css",
    agentName: "Architect",
    status: "success",
    timestamp: "01:14:04",
    durationMs: 145,
    input: { accent: "#8B5CF6", background: "#1B182C" },
    output: "Wrote 34 CSS custom properties to src/styles/tokens.css",
  },
  {
    id: "ev3",
    toolName: "synthesize_voice_avatar",
    agentName: "Builder",
    status: "running",
    timestamp: "01:14:07",
    durationMs: 390,
    input: { strands: 12, fps: 60, micReactive: true },
    output: "Streaming Canvas orbital wave renderer...",
  },
];
