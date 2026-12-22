import React, { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import {
  AICursorOverlay,
  AccordionFAQ,
  ActionConfirmationPill,
  AgentCard,
  AgentStatusBadge,
  AnimatedCounter,
  AnimatedTabs,
  AudioLevelBars,
  BeforeAfterSlider,
  BentoFeatureGrid,
  BlurTextReveal,
  BodyText,
  CTASection,
  CodeEditor,
  CodeGenerationPanel,
  DesktopAssistantWidget,
  DiffViewer,
  DisplayHeading,
  FileExplorer,
  FloatingControlBar,
  FloatingNavbar,
  ImageRevealCurtain,
  InfiniteMarquee,
  KbdShortcut,
  LeadText,
  LivePreview,
  LiveSteeringFeed,
  MagneticButton,
  MarkdownRenderer,
  MessageActions,
  MicrophoneButton,
  ParallaxImageCard,
  PricingCards,
  PromptComposer,
  RealtimeWaveform,
  ScreenAnnotationOverlay,
  ScreenContextPill,
  ScrollTiltShowcase,
  SpotlightCard,
  StaggerGrid,
  StaggerItem,
  StickyScrollShowcase,
  StreamingText,
  TaskProgress,
  TerminalPanel,
  TestimonialGrid,
  ThinkingIndicator,
  ToolCallCard,
  ToolExecutionTimeline,
  VoiceAvatar,
  VoiceStateBadge,
  WordRotate,
  WorkflowCanvas,
  type EditorFileTab,
  type VoiceEngineResult,
} from "@nextera/next-kit";
import {
  INITIAL_AGENTS,
  INITIAL_EDITOR_FILES,
  INITIAL_TASK_STEPS,
  INITIAL_TIMELINE_EVENTS,
  INITIAL_WF_EDGES,
  INITIAL_WF_NODES,
  MOCK_DIFF_AFTER,
  MOCK_DIFF_BEFORE,
  MOCK_FILE_TREE,
  MOCK_GENERATED_CODE,
} from "../data/mockData";
import { ComponentShowcaseCard } from "./ComponentShowcaseCard";

type CategoryFilter =
  | "All"
  | "Overlay"
  | "Voice"
  | "Chat"
  | "Developer"
  | "Agents"
  | "Motion"
  | "Typography";

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Overlay",
  "Voice",
  "Chat",
  "Developer",
  "Agents",
  "Motion",
  "Typography",
];

interface CatalogItem {
  id: string;
  name: string;
  category: Exclude<CategoryFilter, "All">;
  importPath: string;
  description: string;
  code: string;
  wide?: boolean;
  render: () => React.ReactNode;
}

const ASSET = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;

interface AllComponentsCatalogProps {
  voice: VoiceEngineResult;
}

export const AllComponentsCatalog: React.FC<AllComponentsCatalogProps> = ({ voice }) => {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [demoTab, setDemoTab] = useState("overlay");
  const [demoMode, setDemoMode] = useState<"guide" | "act">("act");
  const [sharing, setSharing] = useState(true);
  const [confirmMsg, setConfirmMsg] = useState<string | null>(null);
  const [editorFiles, setEditorFiles] = useState<EditorFileTab[]>(INITIAL_EDITOR_FILES);
  const [activeFile, setActiveFile] = useState("src/components/Home.tsx");

  const items = useMemo<CatalogItem[]>(
    () => [
      // ===================== OVERLAY =====================
      {
        id: "desktop-assistant-widget",
        name: "DesktopAssistantWidget",
        category: "Overlay",
        importPath: "@nextera/next-kit/voice",
        description: "Floating frosted cloud orb with status pill, stop button, and usage quota pill.",
        code: `import { DesktopAssistantWidget, useVoiceEngine } from "@nextera/next-kit/voice";

export function OverlayOrb() {
  const voice = useVoiceEngine();
  return (
    <DesktopAssistantWidget
      state={voice.state}
      level={voice.level}
      statusText="Connecting..."
      metaLabel="Weekly limit · 88% left"
      onToggle={() => void voice.toggleMic()}
    />
  );
}`,
        render: () => (
          <DesktopAssistantWidget
            state={voice.state}
            level={voice.level}
            statusText={voice.state === "idle" ? "Connecting..." : undefined}
            metaLabel="Demo · Playground"
            onToggle={() => void voice.toggleMic()}
          />
        ),
      },
      {
        id: "floating-control-bar",
        name: "FloatingControlBar",
        category: "Overlay",
        importPath: "@nextera/next-kit/overlay",
        description: "Top-center floating Skydive session bar with Guide/Act switch, mini waveform, and text steering.",
        wide: true,
        code: `import { FloatingControlBar } from "@nextera/next-kit/overlay";

<FloatingControlBar
  state="listening"
  mode="act"
  bands={voice.bands}
  onModeChange={setMode}
  onToggleMic={voice.toggleMic}
  onSendText={(text) => console.log(text)}
/>`,
        render: () => (
          <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
            <FloatingControlBar
              state={voice.state}
              mode={demoMode}
              onModeChange={setDemoMode}
              bands={voice.bands}
              onToggleMic={() => void voice.toggleMic()}
              onStop={() => voice.stopMic()}
              onSendText={(t) => voice.setTranscript(t)}
            />
          </div>
        ),
      },
      {
        id: "screen-context-pill",
        name: "ScreenContextPill",
        category: "Overlay",
        importPath: "@nextera/next-kit/overlay",
        description: "Shows the active desktop window streamed to the assistant with a privacy pause toggle.",
        code: `import { ScreenContextPill } from "@nextera/next-kit/overlay";

<ScreenContextPill
  windowTitle="NextEra Desktop — Settings"
  sharing={sharing}
  fps={2}
  onToggleSharing={() => setSharing((s) => !s)}
/>`,
        render: () => (
          <ScreenContextPill
            windowTitle="NextEra Desktop — Settings"
            sharing={sharing}
            onToggleSharing={() => setSharing((s) => !s)}
          />
        ),
      },
      {
        id: "action-confirmation-pill",
        name: "ActionConfirmationPill",
        category: "Overlay",
        importPath: "@nextera/next-kit/overlay",
        description: "Inline safety checkpoint that pauses sensitive desktop actions for human approval.",
        code: `import { ActionConfirmationPill } from "@nextera/next-kit/overlay";

<ActionConfirmationPill
  title="Deploy v0.2.0 to production?"
  detail="Paused before clicking Export & Deploy"
  riskLevel="high"
  onApprove={() => approve()}
  onDeny={() => deny()}
/>`,
        render: () => (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}>
            <ActionConfirmationPill
              title="Deploy v0.2.0 to production?"
              detail="Paused before clicking Export & Deploy"
              riskLevel="high"
              onApprove={() => setConfirmMsg("Approved")}
              onDeny={() => setConfirmMsg("Denied")}
            />
            {confirmMsg && (
              <span style={{ fontSize: "0.75rem", color: "var(--nk-text-muted)" }}>
                Last action: {confirmMsg}
              </span>
            )}
          </div>
        ),
      },
      {
        id: "ai-cursor-and-annotations",
        name: "AICursorOverlay & ScreenAnnotationOverlay",
        category: "Overlay",
        importPath: "@nextera/next-kit/overlay",
        description: "Autonomous AI cursor with click ripples paired with dynamic on-screen highlight callouts.",
        wide: true,
        code: `import { AICursorOverlay, ScreenAnnotationOverlay } from "@nextera/next-kit/overlay";

<div style={{ position: "relative", height: 180 }}>
  <ScreenAnnotationOverlay
    annotations={[{ id: "1", x: 10, y: 36, width: 32, height: 34, step: 1, label: "Click Export" }]}
  />
  <AICursorOverlay x={62} y={48} label="NextEra · Clicking" clicking />
</div>`,
        render: () => (
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 170,
              borderRadius: "var(--nk-radius-md)",
              border: "1px solid var(--nk-border-subtle)",
              background: "var(--nk-bg-base)",
            }}
          >
            <ScreenAnnotationOverlay
              annotations={[
                { id: "a1", x: 8, y: 38, width: 34, height: 34, step: 1, label: "Target UI button" },
              ]}
            />
            <AICursorOverlay x={58} y={46} label="NextEra · Clicking" clicking />
          </div>
        ),
      },
      {
        id: "live-steering-feed",
        name: "LiveSteeringFeed",
        category: "Overlay",
        importPath: "@nextera/next-kit/overlay",
        description: "Compact live stream of voice commands and executed desktop actions.",
        code: `import { LiveSteeringFeed } from "@nextera/next-kit/overlay";

<LiveSteeringFeed
  steps={[
    { id: "1", kind: "voice", text: "“Open workspace settings”", status: "done", time: "01:40" },
    { id: "2", kind: "action", text: "Clicking Export & Deploy", status: "active", time: "01:40" },
  ]}
/>`,
        render: () => (
          <div style={{ width: "100%", maxWidth: 420 }}>
            <LiveSteeringFeed
              steps={[
                { id: "1", kind: "voice", text: "“Open workspace settings”", status: "done", time: "01:40" },
                { id: "2", kind: "action", text: "Clicking Export & Deploy", status: "active", time: "01:40" },
              ]}
            />
          </div>
        ),
      },

      // ===================== VOICE =====================
      {
        id: "voice-avatar",
        name: "VoiceAvatar",
        category: "Voice",
        importPath: "@nextera/next-kit/voice",
        description: "Damped, non-clipping audio-reactive orb supporting frosted cloud and minimal ring styles.",
        code: `import { VoiceAvatar } from "@nextera/next-kit/voice";

<VoiceAvatar state="listening" level={0.55} variant="cloud" glyph="pointer" size={140} />
<VoiceAvatar state="speaking" level={0.65} variant="rings" size={140} />`,
        render: () => (
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            <VoiceAvatar state={voice.state} level={voice.level} variant="cloud" glyph="pointer" size={140} onClick={() => void voice.toggleMic()} />
            <VoiceAvatar state={voice.state} level={voice.level} variant="rings" size={136} onClick={() => void voice.toggleMic()} />
          </div>
        ),
      },
      {
        id: "audio-level-bars",
        name: "AudioLevelBars",
        category: "Voice",
        importPath: "@nextera/next-kit/voice",
        description: "Segmented audio-reactive level boxes driven by real Web Audio FFT frequency bands.",
        code: `import { AudioLevelBars, useVoiceEngine } from "@nextera/next-kit/voice";

const voice = useVoiceEngine();
<AudioLevelBars bands={voice.bands} columns={14} rows={7} />`,
        render: () => <AudioLevelBars bands={voice.bands} columns={14} rows={7} />,
      },
      {
        id: "microphone-button",
        name: "MicrophoneButton",
        category: "Voice",
        importPath: "@nextera/next-kit/voice",
        description: "Interactive microphone toggle with dual concentric audio-reactive rings.",
        code: `import { MicrophoneButton } from "@nextera/next-kit/voice";

<MicrophoneButton
  state={voice.state}
  level={voice.level}
  onClick={() => void voice.toggleMic()}
/>`,
        render: () => (
          <div style={{ padding: "1rem 0" }}>
            <MicrophoneButton state={voice.state} level={voice.level} onClick={() => void voice.toggleMic()} />
          </div>
        ),
      },
      {
        id: "realtime-waveform",
        name: "RealtimeWaveform",
        category: "Voice",
        importPath: "@nextera/next-kit/voice",
        description: "60fps Canvas spectrum bar and oscilloscope waveform synced to Light/Dark tokens.",
        code: `import { RealtimeWaveform } from "@nextera/next-kit/voice";

<RealtimeWaveform bands={voice.bands} state={voice.state} variant="bars" height={56} />`,
        render: () => (
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <RealtimeWaveform bands={voice.bands} state={voice.state} variant="bars" height={54} />
            <RealtimeWaveform bands={voice.bands} waveform={voice.waveform} state={voice.state} variant="line" height={48} />
          </div>
        ),
      },
      {
        id: "voice-state-badge",
        name: "VoiceStateBadge",
        category: "Voice",
        importPath: "@nextera/next-kit/voice",
        description: "Single-indicator voice status pills for Idle, Listening, Thinking, and Speaking.",
        code: `import { VoiceStateBadge } from "@nextera/next-kit/voice";

<VoiceStateBadge state="idle" />
<VoiceStateBadge state="listening" liveMic />
<VoiceStateBadge state="thinking" />
<VoiceStateBadge state="speaking" />`,
        render: () => (
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            <VoiceStateBadge state="idle" />
            <VoiceStateBadge state="listening" liveMic />
            <VoiceStateBadge state="thinking" />
            <VoiceStateBadge state="speaking" />
          </div>
        ),
      },

      // ===================== CHAT =====================
      {
        id: "streaming-text",
        name: "StreamingText",
        category: "Chat",
        importPath: "@nextera/next-kit/chat",
        description: "Token-by-token streaming text renderer with subtle blinking cursor.",
        code: `import { StreamingText } from "@nextera/next-kit/chat";

<StreamingText text="Streaming response tokens cleanly..." streaming intervalMs={30} />`,
        render: () => (
          <div className="nk-msg-bubble" style={{ width: "100%" }}>
            <StreamingText text="NextEra streams responses smoothly with zero layout shift." streaming intervalMs={32} />
          </div>
        ),
      },
      {
        id: "markdown-renderer",
        name: "MarkdownRenderer",
        category: "Chat",
        importPath: "@nextera/next-kit/chat",
        description: "Renders markdown headings, lists, inline code, and syntax-highlighted code blocks with copy.",
        code: `import { MarkdownRenderer } from "@nextera/next-kit/chat";

<MarkdownRenderer content={"### Ready\\n\\n\`\`\`ts\\nconst mode = 'act';\\n\`\`\`"} />`,
        render: () => (
          <div style={{ width: "100%" }}>
            <MarkdownRenderer content={"### Syntax Highlighted\n\nSupports **bold**, `inline code`, and fences:\n\n```ts\nexport const NextEra = { theme: \"dark\", mode: \"act\" };\n```"} />
          </div>
        ),
      },
      {
        id: "tool-call-card",
        name: "ToolCallCard",
        category: "Chat",
        importPath: "@nextera/next-kit/chat",
        description: "Collapsible tool invocation card with running spinner, arguments, output, and latency.",
        code: `import { ToolCallCard } from "@nextera/next-kit/chat";

<ToolCallCard
  defaultExpanded
  tool={{
    id: "t1",
    name: "read_active_window",
    status: "success",
    durationMs: 48,
    args: { app: "VS Code" },
    result: "Focused App.tsx (line 42)",
  }}
/>`,
        render: () => (
          <div style={{ width: "100%" }}>
            <ToolCallCard
              defaultExpanded
              tool={{
                id: "t1",
                name: "read_active_window",
                status: "success",
                durationMs: 48,
                args: { app: "VS Code" },
                result: "Focused App.tsx (line 42)",
              }}
            />
          </div>
        ),
      },
      {
        id: "thinking-indicator",
        name: "ThinkingIndicator & MessageActions",
        category: "Chat",
        importPath: "@nextera/next-kit/chat",
        description: "Shimmering reasoning indicator with expandable trace and message action toolbar.",
        code: `import { ThinkingIndicator, MessageActions } from "@nextera/next-kit/chat";

<ThinkingIndicator mode="thinking" trace="Checking active UI tree..." defaultOpen />
<MessageActions textToCopy="Hello" onRegenerate={() => {}} />`,
        render: () => (
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <ThinkingIndicator mode="thinking" trace="Checking active desktop UI tree..." defaultOpen />
            <MessageActions textToCopy="Copied message!" onRegenerate={() => {}} />
          </div>
        ),
      },
      {
        id: "prompt-composer",
        name: "PromptComposer",
        category: "Chat",
        importPath: "@nextera/next-kit/chat",
        description: "Minimal prompt input bar with quick suggestion chips, voice trigger, and send/stop.",
        wide: true,
        code: `import { PromptComposer } from "@nextera/next-kit/chat";

<PromptComposer
  placeholder="Ask NextEra anything..."
  chips={[{ label: "Guide me", prompt: "Show me where export settings are" }]}
  onSend={(p) => console.log(p)}
/>`,
        render: () => (
          <div style={{ width: "100%" }}>
            <PromptComposer
              placeholder="Ask NextEra anything..."
              chips={[
                { label: "Guide me", prompt: "Show me export settings" },
                { label: "Inspect code", prompt: "Check unused imports" },
              ]}
              onSend={(p) => voice.setTranscript(p)}
              onVoiceClick={() => void voice.toggleMic()}
            />
          </div>
        ),
      },

      // ===================== DEVELOPER =====================
      {
        id: "file-explorer",
        name: "FileExplorer",
        category: "Developer",
        importPath: "@nextera/next-kit/dev",
        description: "Collapsible workspace tree with search filter and git status indicators.",
        code: `import { FileExplorer } from "@nextera/next-kit/dev";

<FileExplorer nodes={files} activePath="src/components/Home.tsx" onSelectFile={setFile} />`,
        render: () => (
          <div style={{ width: "100%" }}>
            <FileExplorer
              nodes={MOCK_FILE_TREE}
              activePath={activeFile}
              onSelectFile={(n) => {
                if (editorFiles.some((f) => f.path === n.path)) setActiveFile(n.path);
              }}
            />
          </div>
        ),
      },
      {
        id: "terminal-panel",
        name: "TerminalPanel",
        category: "Developer",
        importPath: "@nextera/next-kit/dev",
        description: "Interactive sandbox terminal supporting commands (help, ls, build, test, clear) and Up/Down history.",
        code: `import { TerminalPanel } from "@nextera/next-kit/dev";

<TerminalPanel cwd="~/NextEra" />`,
        render: () => (
          <div style={{ width: "100%" }}>
            <TerminalPanel
              cwd="~/NextEra"
              initialLines={[
                { id: "demo-1", kind: "info", text: "Playground demo terminal — type 'help' or 'clear'." },
              ]}
              onExecuteCommand={(cmd) => {
                if (cmd === "help") {
                  return [{ id: `${Date.now()}-h`, kind: "info", text: "Demo commands: help, clear" }];
                }
                return [{ id: `${Date.now()}-e`, kind: "error", text: `unknown demo command: ${cmd}` }];
              }}
            />
          </div>
        ),
      },
      {
        id: "code-editor",
        name: "CodeEditor",
        category: "Developer",
        importPath: "@nextera/next-kit/dev",
        description: "Tabbed editable code editor with syntax highlighting, line gutter, and cursor telemetry.",
        wide: true,
        code: `import { CodeEditor } from "@nextera/next-kit/dev";

<CodeEditor
  files={files}
  activePath={activePath}
  onSelectTab={setActivePath}
  onChangeContent={updateFile}
/>`,
        render: () => (
          <div style={{ width: "100%" }}>
            <CodeEditor
              files={editorFiles}
              activePath={activeFile}
              onSelectTab={setActiveFile}
              onChangeContent={(p, content) =>
                setEditorFiles((prev) => prev.map((f) => (f.path === p ? { ...f, content } : f)))
              }
            />
          </div>
        ),
      },
      {
        id: "diff-viewer",
        name: "DiffViewer",
        category: "Developer",
        importPath: "@nextera/next-kit/dev",
        description: "Unified and Split diff viewer with line numbers and Accept / Reject actions.",
        wide: true,
        code: `import { DiffViewer } from "@nextera/next-kit/dev";

<DiffViewer
  fileName="src/VoiceMeter.tsx"
  before={oldCode}
  after={newCode}
  onAccept={apply}
  onReject={discard}
/>`,
        render: () => (
          <div style={{ width: "100%" }}>
            <DiffViewer
              fileName="src/components/VoiceMeter.tsx"
              before={MOCK_DIFF_BEFORE}
              after={MOCK_DIFF_AFTER}
              onAccept={() => {}}
              onReject={() => {}}
            />
          </div>
        ),
      },
      {
        id: "code-generation-panel",
        name: "CodeGenerationPanel",
        category: "Developer",
        importPath: "@nextera/next-kit/dev",
        description: "Live streaming code synthesis panel with progress bar and Apply / Discard controls.",
        wide: true,
        code: `import { CodeGenerationPanel } from "@nextera/next-kit/dev";

<CodeGenerationPanel
  fileName="src/LiveAudioHUD.tsx"
  promptSummary="Generate audio-reactive HUD"
  generatedCode={code}
  onApply={applyCode}
/>`,
        render: () => (
          <div style={{ width: "100%" }}>
            <CodeGenerationPanel
              fileName="src/components/LiveAudioHUD.tsx"
              promptSummary="Streaming generated Voice HUD component"
              generatedCode={MOCK_GENERATED_CODE}
              onApply={() => {}}
              onDiscard={() => {}}
            />
          </div>
        ),
      },
      {
        id: "live-preview",
        name: "LivePreview",
        category: "Developer",
        importPath: "@nextera/next-kit/dev",
        description: "Sandboxed HTML preview frame with Desktop, Tablet, and Mobile viewport switching.",
        wide: true,
        code: `import { LivePreview } from "@nextera/next-kit/dev";

<LivePreview html={htmlString} height={260} />`,
        render: () => (
          <div style={{ width: "100%" }}>
            <LivePreview
              html={editorFiles.find((f) => f.path === "src/preview.html")?.content ?? ""}
              height={260}
            />
          </div>
        ),
      },

      // ===================== AGENTS =====================
      {
        id: "agent-status-badge",
        name: "AgentStatusBadge",
        category: "Agents",
        importPath: "@nextera/next-kit/agent",
        description: "Minimal single-indicator status badges (no redundant dot+icon stacking).",
        code: `import { AgentStatusBadge } from "@nextera/next-kit/agent";

<AgentStatusBadge status="completed" />
<AgentStatusBadge status="running" />
<AgentStatusBadge status="planning" />
<AgentStatusBadge status="waiting" />
<AgentStatusBadge status="failed" />
<AgentStatusBadge status="idle" />`,
        render: () => (
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            <AgentStatusBadge status="completed" />
            <AgentStatusBadge status="running" />
            <AgentStatusBadge status="planning" />
            <AgentStatusBadge status="waiting" />
            <AgentStatusBadge status="failed" />
            <AgentStatusBadge status="idle" />
          </div>
        ),
      },
      {
        id: "agent-card",
        name: "AgentCard",
        category: "Agents",
        importPath: "@nextera/next-kit/agent",
        description: "Agent status & telemetry card with progress bar, token counter, and Run/Pause controls.",
        code: `import { AgentCard } from "@nextera/next-kit/agent";

<AgentCard agent={agentData} onToggleRun={toggleAgent} />`,
        render: () => (
          <div style={{ width: "100%" }}>
            <AgentCard agent={INITIAL_AGENTS[1]} onToggleRun={() => {}} />
          </div>
        ),
      },
      {
        id: "task-progress",
        name: "TaskProgress",
        category: "Agents",
        importPath: "@nextera/next-kit/agent",
        description: "Multi-step execution checklist with live completion percentage and step durations.",
        code: `import { TaskProgress } from "@nextera/next-kit/agent";

<TaskProgress steps={steps} />`,
        render: () => (
          <div style={{ width: "100%" }}>
            <TaskProgress steps={INITIAL_TASK_STEPS} />
          </div>
        ),
      },
      {
        id: "tool-execution-timeline",
        name: "ToolExecutionTimeline",
        category: "Agents",
        importPath: "@nextera/next-kit/agent",
        description: "Chronological tool execution trace with latency bars and expandable JSON payloads.",
        code: `import { ToolExecutionTimeline } from "@nextera/next-kit/agent";

<ToolExecutionTimeline events={events} />`,
        render: () => (
          <div style={{ width: "100%" }}>
            <ToolExecutionTimeline events={INITIAL_TIMELINE_EVENTS} />
          </div>
        ),
      },
      {
        id: "workflow-canvas",
        name: "WorkflowCanvas",
        category: "Agents",
        importPath: "@nextera/next-kit/agent",
        description: "Interactive agent workflow graph with animated SVG bezier edges and clickable nodes.",
        wide: true,
        code: `import { WorkflowCanvas } from "@nextera/next-kit/agent";

<WorkflowCanvas nodes={nodes} edges={edges} onSelectNode={setSelected} />`,
        render: () => (
          <div style={{ width: "100%" }}>
            <WorkflowCanvas nodes={INITIAL_WF_NODES} edges={INITIAL_WF_EDGES} height={260} />
          </div>
        ),
      },

      // ===================== MOTION =====================
      {
        id: "blur-text-and-rotate",
        name: "BlurTextReveal & WordRotate",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "GPU-accelerated hero text reveal and smooth AnimatePresence rotating words.",
        code: `import { BlurTextReveal, WordRotate } from "@nextera/next-kit/motion";

<BlurTextReveal text="A quiet companion that" as="h2" />
<WordRotate words={["guides.", "acts.", "steers."]} />`,
        render: () => (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem", alignItems: "center", textAlign: "center" }}>
            <BlurTextReveal text="A quiet companion that" as="h2" className="nk-type-h2" />
            <div className="nk-type-h2" style={{ color: "var(--nk-text-muted)" }}>
              <WordRotate words={["guides every click.", "acts with precision.", "steers by voice."]} />
            </div>
          </div>
        ),
      },
      {
        id: "magnetic-button",
        name: "MagneticButton",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Spring-physics magnetic CTA button with zero React re-renders on pointer move.",
        code: `import { MagneticButton } from "@nextera/next-kit/motion";

<MagneticButton variant="primary">Download Desktop</MagneticButton>`,
        render: () => (
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <MagneticButton variant="primary">
              Download Desktop <ArrowUpRight size={14} />
            </MagneticButton>
            <MagneticButton variant="secondary">Read Docs</MagneticButton>
          </div>
        ),
      },
      {
        id: "animated-tabs",
        name: "AnimatedTabs",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Shared-element spring pill tabs using Framer Motion layoutId.",
        code: `import { AnimatedTabs } from "@nextera/next-kit/motion";

<AnimatedTabs
  activeId={tab}
  onChange={setTab}
  tabs={[{ id: "overlay", label: "Overlay" }, { id: "voice", label: "Voice" }]}
/>`,
        render: () => (
          <AnimatedTabs
            activeId={demoTab}
            onChange={setDemoTab}
            tabs={[
              { id: "overlay", label: "Overlay" },
              { id: "voice", label: "Voice" },
              { id: "motion", label: "Motion" },
            ]}
          />
        ),
      },
      {
        id: "spotlight-card",
        name: "SpotlightCard & StaggerGrid",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Zero-rerender radial pointer spotlight card inside a viewport-triggered stagger grid.",
        wide: true,
        code: `import { SpotlightCard, StaggerGrid, StaggerItem } from "@nextera/next-kit/motion";

<StaggerGrid>
  <StaggerItem><SpotlightCard>Hover for pointer spotlight</SpotlightCard></StaggerItem>
</StaggerGrid>`,
        render: () => (
          <div style={{ width: "100%" }}>
            <StaggerGrid>
              {["Zero re-renders", "Spring physics", "LazyMotion"].map((title) => (
                <StaggerItem key={title}>
                  <SpotlightCard>
                    <strong style={{ fontSize: "0.9rem" }}>{title}</strong>
                    <BodyText style={{ fontSize: "0.8rem", marginTop: "0.3rem" }}>
                      Move your cursor across this card to feel the soft radial highlight.
                    </BodyText>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        ),
      },
      {
        id: "infinite-marquee",
        name: "InfiniteMarquee",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Seamless GPU-translated marquee ribbon that pauses cleanly on hover.",
        wide: true,
        code: `import { InfiniteMarquee } from "@nextera/next-kit/motion";

<InfiniteMarquee items={["Screen Vision", "Cloud Orb", "AI Cursor", "Safety Pills"]} />`,
        render: () => (
          <div style={{ width: "100%" }}>
            <InfiniteMarquee
              items={["Screen Vision", "Cloud Orb", "AI Cursor", "Safety Pills", "Light & Dark", "Web Audio FFT"]}
            />
          </div>
        ),
      },
      {
        id: "scroll-tilt-showcase",
        name: "ScrollTiltShowcase",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Scroll-driven 3D perspective product frame that flattens smoothly into view.",
        wide: true,
        code: `import { ScrollTiltShowcase } from "@nextera/next-kit/motion";

<ScrollTiltShowcase
  src="/images/hero-desktop-dark.png"
  alt="NextEra Desktop"
  caption="Scroll to see 3D perspective settle"
/>`,
        render: () => (
          <ScrollTiltShowcase
            src={ASSET("hero-desktop-dark.png")}
            alt="NextEra desktop dark render"
            caption="Scroll past this card to feel the 3D perspective tilt flatten smoothly"
          />
        ),
      },
      {
        id: "before-after-slider",
        name: "BeforeAfterSlider",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Draggable pointer & keyboard image comparison slider (ideal for Light vs Dark previews).",
        wide: true,
        code: `import { BeforeAfterSlider } from "@nextera/next-kit/motion";

<BeforeAfterSlider
  beforeSrc="/images/hero-desktop-light.png"
  afterSrc="/images/hero-desktop-dark.png"
  beforeLabel="Soft White"
  afterLabel="Soft Black"
/>`,
        render: () => (
          <BeforeAfterSlider
            beforeSrc={ASSET("hero-desktop-light.png")}
            afterSrc={ASSET("hero-desktop-dark.png")}
            beforeLabel="Soft White (Light)"
            afterLabel="Soft Black (Dark)"
          />
        ),
      },
      {
        id: "parallax-image-card",
        name: "ParallaxImageCard",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Scroll-linked parallax image container with editorial bottom gradient caption.",
        code: `import { ParallaxImageCard } from "@nextera/next-kit/motion";

<ParallaxImageCard
  src="/images/orb-studio.png"
  alt="Frosted Cloud Orb"
  eyebrow="VOICE ENGINE"
  title="Damped Frosted Cloud Orb"
  height={260}
/>`,
        render: () => (
          <ParallaxImageCard
            src={ASSET("orb-studio.png")}
            alt="Frosted Cloud Orb"
            eyebrow="VOICE ENGINE"
            title="Damped Frosted Cloud Orb"
            description="Smooth scroll-linked vertical parallax."
            height={250}
          />
        ),
      },
      {
        id: "image-reveal-curtain",
        name: "ImageRevealCurtain",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Viewport-triggered GPU clip-path curtain reveal with gentle scale settle.",
        code: `import { ImageRevealCurtain } from "@nextera/next-kit/motion";

<ImageRevealCurtain
  src="/images/hero-desktop-light.png"
  alt="NextEra light workspace"
  caption="GPU clip-path curtain reveal"
/>`,
        render: () => (
          <ImageRevealCurtain
            src={ASSET("hero-desktop-light.png")}
            alt="NextEra light workspace"
            caption="GPU clip-path curtain reveal"
          />
        ),
      },
      {
        id: "sticky-scroll-showcase",
        name: "StickyScrollShowcase",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Split-screen narrative where clicking or scrolling steps crossfades sticky product visuals.",
        wide: true,
        code: `import { StickyScrollShowcase } from "@nextera/next-kit/motion";

<StickyScrollShowcase steps={featureSteps} />`,
        render: () => (
          <StickyScrollShowcase
            steps={[
              {
                id: "k1",
                eyebrow: "Overlay",
                title: "Soft Black Desktop Workspace",
                description: "Whisper-quiet floating bar over native applications.",
                imageSrc: ASSET("hero-desktop-dark.png"),
                imageAlt: "Dark desktop",
              },
              {
                id: "k2",
                eyebrow: "Adaptive",
                title: "Soft White Light Mode",
                description: "Matches macOS & Windows light appearance automatically.",
                imageSrc: ASSET("hero-desktop-light.png"),
                imageAlt: "Light desktop",
              },
              {
                id: "k3",
                eyebrow: "Acoustics",
                title: "Frosted Cloud Orb",
                description: "Smoothly responds to real microphone audio without clipping.",
                imageSrc: ASSET("orb-studio.png"),
                imageAlt: "Frosted orb",
              },
            ]}
          />
        ),
      },
      {
        id: "bento-feature-grid",
        name: "BentoFeatureGrid",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Asymmetric website bento layout with staggered scroll entrance and visual frames.",
        wide: true,
        code: `import { BentoFeatureGrid } from "@nextera/next-kit/motion";

<BentoFeatureGrid items={bentoItems} />`,
        render: () => (
          <BentoFeatureGrid
            items={[
              {
                id: "bg1",
                eyebrow: "01 · OVERLAY",
                title: "Floating Desktop Control",
                description: "Guide or act seamlessly across any open desktop window.",
                imageSrc: ASSET("hero-desktop-dark.png"),
                span: 2,
              },
              {
                id: "bg2",
                eyebrow: "02 · VOICE",
                title: "Damped Cloud Orb",
                description: "Zero-clipping Web Audio FFT visualizer.",
                imageSrc: ASSET("orb-studio.png"),
                span: 1,
              },
            ]}
          />
        ),
      },
      {
        id: "floating-navbar",
        name: "FloatingNavbar",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Frosted-glass floating website navbar with layoutId active link highlight.",
        wide: true,
        code: `import { FloatingNavbar } from "@nextera/next-kit/motion";

<FloatingNavbar
  brandName="NextEra"
  activeId={active}
  onSelect={setActive}
  links={[{ id: "product", label: "Product" }, { id: "pricing", label: "Pricing" }]}
/>`,
        render: () => (
          <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
            <FloatingNavbar
              brandName="NextEra"
              logoSrc={ASSET("logo.png")}
              activeId={demoTab}
              onSelect={setDemoTab}
              links={[
                { id: "overlay", label: "Product" },
                { id: "voice", label: "Voice" },
                { id: "motion", label: "Pricing" },
              ]}
              ctaLabel="Download"
            />
          </div>
        ),
      },
      {
        id: "animated-counter",
        name: "AnimatedCounter",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Viewport-triggered eased numeric counter for landing-page KPI metrics.",
        code: `import { AnimatedCounter } from "@nextera/next-kit/motion";

<AnimatedCounter value={99.9} decimals={1} suffix="%" label="Local privacy" />`,
        render: () => (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", width: "100%" }}>
            <AnimatedCounter value={14} suffix="ms" label="Audio latency" />
            <AnimatedCounter value={99.9} decimals={1} suffix="%" label="Local privacy" />
          </div>
        ),
      },
      {
        id: "accordion-faq",
        name: "AccordionFAQ",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Smooth Framer Motion website FAQ accordion with rotating toggle icon.",
        code: `import { AccordionFAQ } from "@nextera/next-kit/motion";

<AccordionFAQ items={[{ id: "1", question: "Does it support Light & Dark?", answer: "Yes!" }]} />`,
        render: () => (
          <AccordionFAQ
            items={[
              {
                id: "f1",
                question: "Does it support Light & Dark themes?",
                answer: "Yes, toggle data-nk-theme='light' or 'dark' on any container.",
              },
              {
                id: "f2",
                question: "Can I import only @nextera/next-kit/motion?",
                answer: "Yes, every module ships with clean ESM/CJS subpath exports.",
              },
            ]}
          />
        ),
      },
      {
        id: "pricing-cards",
        name: "PricingCards",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Website pricing section with Framer Motion billing toggle and animated price transitions.",
        wide: true,
        code: `import { PricingCards } from "@nextera/next-kit/motion";

<PricingCards tiers={tiers} onSelectTier={(id, billing) => console.log(id, billing)} />`,
        render: () => (
          <PricingCards
            tiers={[
              {
                id: "free",
                name: "Starter",
                description: "Core UI & voice kit.",
                monthlyPrice: 0,
                yearlyPrice: 0,
                features: ["Light & Dark themes", "All motion primitives"],
              },
              {
                id: "pro",
                name: "Pro",
                description: "Desktop automation suite.",
                monthlyPrice: 24,
                yearlyPrice: 19,
                featured: true,
                features: ["Skydive overlay", "Autonomous cursor", "Safety pills"],
              },
            ]}
          />
        ),
      },
      {
        id: "testimonial-grid-and-cta",
        name: "TestimonialGrid & CTASection",
        category: "Motion",
        importPath: "@nextera/next-kit/motion",
        description: "Staggered social proof cards and closing editorial CTA banner with magnetic buttons.",
        wide: true,
        code: `import { TestimonialGrid, CTASection } from "@nextera/next-kit/motion";

<TestimonialGrid items={testimonials} />
<CTASection headline="Ship NextEra today" subtitle="Drop in modular Framer Motion blocks." />`,
        render: () => (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "100%" }}>
            <TestimonialGrid
              items={[
                { id: "ts1", quote: "Cleanest monochrome dark & light UI kit we have used.", author: "Selin Kaya", role: "Design Engineer", initials: "SK" },
                { id: "ts2", quote: "Scroll animations stay locked at 60fps with zero jank.", author: "Mert Demir", role: "Frontend Lead", initials: "MD" },
              ]}
            />
            <CTASection
              headline="Build calm AI experiences."
              subtitle="Modular components ready for your desktop app and marketing site."
            />
          </div>
        ),
      },

      // ===================== TYPOGRAPHY =====================
      {
        id: "typography-scale",
        name: "Typography & KbdShortcut",
        category: "Typography",
        importPath: "@nextera/next-kit/typography",
        description: "DisplayHeading, LeadText, BodyText, and keyboard shortcut badges wired to FONT_PRESETS.",
        wide: true,
        code: `import { DisplayHeading, LeadText, KbdShortcut } from "@nextera/next-kit/typography";

<DisplayHeading>Control your desktop by voice.</DisplayHeading>
<LeadText>Calm typography scaled for dark and light themes.</LeadText>
<KbdShortcut keys={["Ctrl", "Space"]} />`,
        render: () => (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", width: "100%" }}>
            <DisplayHeading style={{ fontSize: "2rem" }}>Control your desktop by voice.</DisplayHeading>
            <LeadText>Calm typographic rhythm calibrated for both Soft White and Soft Black themes.</LeadText>
            <KbdShortcut keys={["Ctrl", "Space"]} />
          </div>
        ),
      },
    ],
    [voice, demoTab, demoMode, sharing, confirmMsg, editorFiles, activeFile]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catOk = category === "All" || item.category === category;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [items, category, query]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      {/* Clean Filter & Search Toolbar */}
      <div className="pg-catalog-bar">
        <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`nk-btn nk-btn--sm ${category === cat ? "nk-btn--primary" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="pg-search-box">
          <Search size={14} color="var(--nk-text-muted)" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${items.length} components...`}
            aria-label="Search components"
          />
        </label>
      </div>

      {/* Spacious 2-column (or full-width for wide components) Registry Grid */}
      {filtered.length === 0 ? (
        <div className="nk-panel nk-pad--lg" style={{ textAlign: "center", color: "var(--nk-text-muted)" }}>
          No components matched “{query}”.
        </div>
      ) : (
        <div className="pg-doc-grid">
          {filtered.map((item) => (
            <ComponentShowcaseCard
              key={item.id}
              name={item.name}
              category={item.category}
              importPath={item.importPath}
              description={item.description}
              code={item.code}
              wide={item.wide}
            >
              {item.render()}
            </ComponentShowcaseCard>
          ))}
        </div>
      )}
    </div>
  );
};
