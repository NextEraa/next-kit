import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Bot,
  Code2,
  LayoutGrid,
  MessageSquare,
  Mic,
  Monitor,
  Moon,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  Type,
  Volume2,
} from "lucide-react";
import { SkydiveDesktopDemo } from "./components/SkydiveDesktopDemo";
import { WebsiteMotionLab } from "./components/WebsiteMotionLab";
import {
  AIChatInterface,
  AgentCard,
  AgentStatusBadge,
  AudioLevelBars,
  Badge,
  CodeEditor,
  CodeGenerationPanel,
  DesktopAssistantWidget,
  DiffViewer,
  FONT_PRESETS,
  FileExplorer,
  LivePreview,
  MarkdownRenderer,
  MessageActions,
  MicrophoneButton,
  MotionProvider,
  Panel,
  RealtimeWaveform,
  ScrollProgressBar,
  StreamingText,
  TaskProgress,
  TerminalPanel,
  ThinkingIndicator,
  ToolCallCard,
  ToolExecutionTimeline,
  VoiceAvatar,
  VoiceInteractionPanel,
  VoiceStateBadge,
  WorkflowCanvas,
  applyFontPreset,
  useVoiceEngine,
  type AgentCardData,
  type ChatMessageData,
  type EditorFileTab,
  type FontPresetId,
  type TaskStepItem,
  type TimelineToolEvent,
  type WorkflowEdgeData,
  type WorkflowNodeData,
} from "@vsforce/next-kit";
import {
  INITIAL_AGENTS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_EDITOR_FILES,
  INITIAL_TASK_STEPS,
  INITIAL_TIMELINE_EVENTS,
  INITIAL_WF_EDGES,
  INITIAL_WF_NODES,
  MOCK_DIFF_AFTER,
  MOCK_DIFF_BEFORE,
  MOCK_FILE_TREE,
  MOCK_GENERATED_CODE,
} from "./data/mockData";

type SectionKey = "overlay" | "motion" | "overview" | "chat" | "voice" | "dev" | "agent";

const NAV_ITEMS: Array<{ key: SectionKey; label: string; count: number; icon: React.FC<{ size?: number }> }> = [
  { key: "overlay", label: "Skydive Overlay", count: 7, icon: Monitor },
  { key: "motion", label: "Website & Fonts", count: 13, icon: Type },
  { key: "voice", label: "Voice Interaction", count: 7, icon: Mic },
  { key: "chat", label: "AI Chat Interface", count: 7, icon: MessageSquare },
  { key: "dev", label: "Developer IDE", count: 6, icon: Code2 },
  { key: "agent", label: "AI Agents", count: 5, icon: Bot },
  { key: "overview", label: "Full Studio", count: 42, icon: LayoutGrid },
];

export const App: React.FC = () => {
  const [section, setSection] = useState<SectionKey>("overlay");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeFont, setActiveFont] = useState<FontPresetId>("swiss-minimal");

  useEffect(() => {
    document.documentElement.setAttribute("data-nk-theme", theme);
  }, [theme]);

  useEffect(() => {
    applyFontPreset(activeFont);
  }, [activeFont]);

  // Shared live Voice Engine (Real Mic + SpeechSynthesis + FFT bands!)
  const voice = useVoiceEngine({ bandCount: 24, sensitivity: 1.5, lang: "tr-TR" });

  // Interactive Chat State with real mock streaming + animated tool calling
  const [messages, setMessages] = useState<ChatMessageData[]>(INITIAL_CHAT_MESSAGES);
  const [isGenerating, setIsGenerating] = useState(false);
  const streamTimerRef = useRef<number | null>(null);

  // Interactive Developer IDE State
  const [files, setFiles] = useState<EditorFileTab[]>(INITIAL_EDITOR_FILES);
  const [activeFilePath, setActiveFilePath] = useState<string>("src/components/Home.tsx");

  // Interactive Agent Workflow Simulation State
  const [agents, setAgents] = useState<AgentCardData[]>(INITIAL_AGENTS);
  const [wfNodes, setWfNodes] = useState<WorkflowNodeData[]>(INITIAL_WF_NODES);
  const [wfEdges, setWfEdges] = useState<WorkflowEdgeData[]>(INITIAL_WF_EDGES);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("n4");
  const [taskSteps, setTaskSteps] = useState<TaskStepItem[]>(INITIAL_TASK_STEPS);
  const [timeline, setTimeline] = useState<TimelineToolEvent[]>(INITIAL_TIMELINE_EVENTS);
  const [simRunning, setSimRunning] = useState(false);

  const previewHtml = useMemo(() => {
    return files.find((f) => f.path === "src/preview.html")?.content ?? INITIAL_EDITOR_FILES[1].content;
  }, [files]);

  const stopStream = () => {
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsGenerating(false);
    setMessages((prev) => prev.map((m) => ({ ...m, streaming: false })));
  };

  const handleSendPrompt = (prompt: string) => {
    stopStream();
    const nowLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: ChatMessageData = {
      id: `u-${Date.now()}`,
      role: "user",
      content: prompt,
      timestamp: nowLabel,
    };

    const assistantId = `a-${Date.now() + 1}`;
    const fullReply = `**${prompt}** isteğini analiz ettim ve NextDive bileşenlerini buna göre hazırladım:

- **Deep Space (\`#1B182C\`)** yüzey ve **Neon Purple (\`#8B5CF6\`)** vurgu tokenları bağlandı.
- Modüler import yapısı doğrulandı.

\`\`\`tsx
import { AIChatInterface, VoiceAvatar } from "@vsforce/next-kit";

export function NextDivePanel() {
  return <VoiceAvatar state="listening" level={0.68} />;
}
\`\`\``;

    const assistantStub: ChatMessageData = {
      id: assistantId,
      role: "assistant",
      content: "",
      timestamp: nowLabel,
      streaming: true,
      thinking: {
        mode: "thinking",
        trace: `Analyzing prompt: "${prompt}"\nSelecting matching @vsforce/next-kit modules...`,
      },
      toolCalls: [
        {
          id: `tc-${Date.now()}`,
          name: "analyze_workspace_symbols",
          status: "running",
          args: { query: prompt.slice(0, 48), scope: "@vsforce/next-kit" },
        },
      ],
    };

    setMessages((prev) => [...prev, userMsg, assistantStub]);
    setIsGenerating(true);

    // Transition tool call to success then stream tokens
    window.setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                thinking: { ...m.thinking!, mode: "generating" },
                toolCalls: m.toolCalls?.map((tc) => ({
                  ...tc,
                  status: "success",
                  durationMs: 164,
                  result: "Matched 4 modules: chat, voice, dev, agent",
                })),
              }
            : m
        )
      );

      let pos = 0;
      streamTimerRef.current = window.setInterval(() => {
        pos = Math.min(fullReply.length, pos + 7);
        const done = pos >= fullReply.length;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content: fullReply.slice(0, pos),
                  streaming: !done,
                  thinking: done ? { ...m.thinking!, mode: "done", durationSec: 1.1 } : m.thinking,
                }
              : m
          )
        );
        if (done) {
          if (streamTimerRef.current !== null) {
            window.clearInterval(streamTimerRef.current);
            streamTimerRef.current = null;
          }
          setIsGenerating(false);
        }
      }, 22);
    }, 650);
  };

  const handleUpdateFile = (path: string, nextContent: string) => {
    setFiles((prev) => prev.map((f) => (f.path === path ? { ...f, content: nextContent } : f)));
  };

  const handleResetFile = (path: string) => {
    const orig = INITIAL_EDITOR_FILES.find((f) => f.path === path);
    if (orig) handleUpdateFile(path, orig.content);
  };

  const handleApplyGenerated = (code: string) => {
    handleUpdateFile("src/components/Home.tsx", code);
    setActiveFilePath("src/components/Home.tsx");
  };

  const runAgentSimulation = () => {
    if (simRunning) return;
    setSimRunning(true);

    setAgents((prev) =>
      prev.map((a, idx) => ({
        ...a,
        status: idx === 0 ? "running" : "waiting",
        progress: idx === 0 ? 35 : 0,
      }))
    );
    setWfNodes((prev) =>
      prev.map((n) => ({
        ...n,
        status: n.id === "n1" ? "completed" : n.id === "n2" || n.id === "n3" ? "running" : "waiting",
      }))
    );
    setWfEdges((prev) => prev.map((e) => ({ ...e, active: e.from === "n1" })));
    setTaskSteps([
      { id: "s1", label: "Resolve semantic design tokens", detail: "Inspecting #1B182C & #8B5CF6", status: "running", duration: "0.2s" },
      { id: "s2", label: "Wire Web Audio AnalyserNode", detail: "Pending planner output", status: "pending" },
      { id: "s3", label: "Generate Developer & Agent modules", detail: "Pending audio bindings", status: "pending" },
      { id: "s4", label: "Verify library bundle & unit tests", detail: "Pending codegen", status: "pending" },
    ]);

    window.setTimeout(() => {
      setAgents((prev) =>
        prev.map((a, idx) => ({
          ...a,
          status: idx === 0 ? "completed" : idx === 1 ? "running" : "waiting",
          progress: idx === 0 ? 100 : idx === 1 ? 65 : 10,
        }))
      );
      setWfNodes((prev) =>
        prev.map((n) => ({
          ...n,
          status: n.id === "n4" ? "running" : n.id === "n5" ? "waiting" : "completed",
        }))
      );
      setWfEdges((prev) => prev.map((e) => ({ ...e, active: e.to === "n4" })));
      setTaskSteps([
        { id: "s1", label: "Resolve semantic design tokens", detail: "34 CSS tokens verified", status: "completed", duration: "0.4s" },
        { id: "s2", label: "Wire Web Audio AnalyserNode", detail: "Mic FFT + SpeechSynthesis active", status: "completed", duration: "0.9s" },
        { id: "s3", label: "Generate Developer & Agent modules", detail: "Writing TSX bundles...", status: "running", duration: "1.4s" },
        { id: "s4", label: "Verify library bundle & unit tests", detail: "Queued", status: "pending" },
      ]);
      setTimeline((prev) => [
        ...prev,
        {
          id: `sim-${Date.now()}`,
          toolName: "compile_tsup_bundle",
          agentName: "Builder",
          status: "running",
          timestamp: new Date().toLocaleTimeString([], { hour12: false }),
          durationMs: 280,
          input: { entry: ["chat", "voice", "dev", "agent"] },
          output: "Building ESM + CJS + d.ts...",
        },
      ]);
    }, 1100);

    window.setTimeout(() => {
      setAgents((prev) => prev.map((a) => ({ ...a, status: "completed", progress: 100 })));
      setWfNodes((prev) => prev.map((n) => ({ ...n, status: "completed" })));
      setWfEdges((prev) => prev.map((e) => ({ ...e, active: false })));
      setTaskSteps([
        { id: "s1", label: "Resolve semantic design tokens", detail: "34 CSS tokens verified", status: "completed", duration: "0.4s" },
        { id: "s2", label: "Wire Web Audio AnalyserNode", detail: "Mic FFT + SpeechSynthesis active", status: "completed", duration: "0.9s" },
        { id: "s3", label: "Generate Developer & Agent modules", detail: "All 22 components built", status: "completed", duration: "1.7s" },
        { id: "s4", label: "Verify library bundle & unit tests", detail: "Vitest + TypeScript strict passed", status: "completed", duration: "0.6s" },
      ]);
      setTimeline((prev) =>
        prev.map((ev) => (ev.status === "running" ? { ...ev, status: "success", output: "✓ Bundle verified cleanly" } : ev))
      );
      setSimRunning(false);
    }, 2500);
  };

  const selectedNode = wfNodes.find((n) => n.id === selectedNodeId) ?? wfNodes[0];

  return (
    <MotionProvider>
      <ScrollProgressBar />
      <div className="pg-shell nk-root">
      <aside className="pg-sidebar">
        <div className="pg-brand">
          <div className="pg-brand-mark" aria-hidden="true">N</div>
          <div>
            <div style={{ fontFamily: "var(--nk-font-display)", fontWeight: 700, fontSize: "1.02rem" }}>
              NextDive <span style={{ color: "var(--nk-text-muted)" }}>Kit</span>
            </div>
            <div style={{ fontSize: "0.72rem", color: "var(--nk-text-muted)" }}>@vsforce/next-kit v0.1</div>
          </div>
        </div>

        <nav className="pg-nav" aria-label="Component modules">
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
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                  <Icon size={16} />
                  <span>{item.label}</span>
                </span>
                <Badge tone={active ? "accent" : "neutral"}>{item.count}</Badge>
              </button>
            );
          })}
        </nav>

        <div className="pg-swatch-row">
          <div style={{ fontWeight: 600, color: "var(--nk-text-primary)", marginBottom: "0.15rem" }}>
            Theme &amp; Typography
          </div>
          <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
            <span style={{ color: "var(--nk-text-muted)", fontSize: "0.7rem" }}>Active Font Pairing</span>
            <select
              value={activeFont}
              onChange={(e) => setActiveFont(e.target.value as FontPresetId)}
              aria-label="Select font pairing"
              style={{
                padding: "0.38rem 0.5rem",
                borderRadius: "var(--nk-radius-sm)",
                background: "var(--nk-bg-base)",
                border: "1px solid var(--nk-border-default)",
                color: "var(--nk-text-primary)",
                fontSize: "0.76rem",
              }}
            >
              {FONT_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.displayLabel})
                </option>
              ))}
            </select>
          </label>
          <div className="pg-swatch">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
              <span className="pg-swatch-chip" style={{ background: "#0B0B0D" }} />
              Soft Black
            </span>
            <code style={{ fontFamily: "var(--nk-font-mono)", color: "var(--nk-text-muted)" }}>#0B0B0D</code>
          </div>
          <div className="pg-swatch">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
              <span className="pg-swatch-chip" style={{ background: "#FFFFFF" }} />
              Soft White
            </span>
            <code style={{ fontFamily: "var(--nk-font-mono)", color: "var(--nk-text-muted)" }}>#FFFFFF</code>
          </div>
        </div>
      </aside>

      <main className="pg-main">
        <header className="pg-topbar">
          <div>
            <h1 className="pg-title">
              {section === "overlay" && "Skydive Desktop Overlay Kit"}
              {section === "motion" && "Website Framer Motion & Typography"}
              {section === "overview" && "NextDive Full Studio"}
              {section === "chat" && "AI Chat Interface"}
              {section === "voice" && "Voice Interaction Lab"}
              {section === "dev" && "Developer IDE Components"}
              {section === "agent" && "AI Agent Components"}
            </h1>
            <p className="pg-subtitle">
              {section === "overlay" && "Floating command bar, cloud orb, autonomous AI cursor, on-screen annotations, vision pill, and safety confirmation checkpoints."}
              {section === "motion" && "60fps LazyMotion landing-page components (blur reveal, word rotate, magnetic CTA, spotlight cards, layoutId tabs) + 5 curated font pairings."}
              {section === "overview" && "Modular component library (@vsforce/next-kit) — test live chat streaming, real microphone audio, code preview, and agent workflows."}
              {section === "chat" && "Streaming AI responses, Markdown syntax highlighting, animated tool calling, thinking traces, and message actions."}
              {section === "voice" && "Real Web Audio API microphone input, audio-reactive LED boxes, pulsing mic, orbital avatar, and 60fps waveform."}
              {section === "dev" && "Live-wired File Explorer, tabbed Code Editor, sandboxed Live Preview, interactive Terminal, Diff Viewer, and Code Gen Panel."}
              {section === "agent" && "Agent telemetry cards, interactive SVG workflow graph, step progress, tool execution timeline, and status indicators."}
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", flexWrap: "wrap" }}>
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
            <VoiceStateBadge state={voice.state} liveMic={voice.micActive} />
            <button
              type="button"
              className={`nk-btn ${voice.micActive ? "nk-btn--danger" : "nk-btn--primary"}`}
              onClick={() => void voice.toggleMic()}
            >
              <Mic size={14} />
              {voice.micActive ? "Stop Live Mic" : "Test Live Mic"}
            </button>
          </div>
        </header>

        {/* ===================== SKYDIVE DESKTOP OVERLAY ===================== */}
        {section === "overlay" && (
          <>
            <SkydiveDesktopDemo voice={voice} />

            <div>
              <div className="pg-section-head">
                <h2>Floating Cloud Orb — Light vs Dark Side-by-Side</h2>
                <Badge tone="neutral">DesktopAssistantWidget</Badge>
              </div>
              <div className="pg-grid-2">
                <div className="pg-desktop-stage" data-nk-theme="light">
                  <DesktopAssistantWidget
                    theme="light"
                    state={voice.state}
                    level={voice.level}
                    statusText={voice.state === "idle" ? "Connecting..." : undefined}
                    onToggle={() => void voice.toggleMic()}
                  />
                </div>
                <div className="pg-desktop-stage" data-nk-theme="dark">
                  <DesktopAssistantWidget
                    theme="dark"
                    state={voice.state}
                    level={voice.level}
                    statusText={voice.state === "idle" ? "Connecting..." : undefined}
                    onToggle={() => void voice.toggleMic()}
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {/* ===================== WEBSITE FRAMER MOTION & FONTS ===================== */}
        {section === "motion" && (
          <WebsiteMotionLab activeFont={activeFont} onSelectFont={setActiveFont} />
        )}

        {/* ===================== OVERVIEW / FULL STUDIO ===================== */}
        {section === "overview" && (
          <>
            <div>
              <div className="pg-section-head">
                <h2>Desktop Voice Assistant Overlay (Light &amp; Dark Side-by-Side)</h2>
                <Badge tone="neutral">DesktopAssistantWidget</Badge>
              </div>
              <div className="pg-grid-2">
                <div className="pg-desktop-stage" data-nk-theme="light">
                  <DesktopAssistantWidget
                    theme="light"
                    state={voice.state}
                    level={voice.level}
                    statusText={voice.state === "idle" ? "Connecting..." : undefined}
                    onToggle={() => void voice.toggleMic()}
                  />
                </div>
                <div className="pg-desktop-stage" data-nk-theme="dark">
                  <DesktopAssistantWidget
                    theme="dark"
                    state={voice.state}
                    level={voice.level}
                    statusText={voice.state === "idle" ? "Connecting..." : undefined}
                    onToggle={() => void voice.toggleMic()}
                  />
                </div>
              </div>
            </div>

            <div className="pg-grid-2">
              <AIChatInterface
                messages={messages}
                isGenerating={isGenerating}
                onSend={handleSendPrompt}
                onStop={stopStream}
                onVoiceClick={() => setSection("voice")}
                onInsertCode={(code) => {
                  handleUpdateFile("src/components/Home.tsx", code);
                  setActiveFilePath("src/components/Home.tsx");
                }}
                chips={[
                  { label: "Build Voice HUD", prompt: "Generate a Voice HUD component with AudioLevelBars" },
                  { label: "Refactor Preview", prompt: "Optimize the NextDive LivePreview sandbox layout" },
                  { label: "Run Tool Audit", prompt: "Run workspace symbol analysis with tool calling" },
                ]}
              />

              <VoiceInteractionPanel engine={voice} avatarMode="orb" />
            </div>

            <div>
              <div className="pg-section-head">
                <h2>Developer Workbench (Explorer → Editor → Live Preview)</h2>
                <Badge tone="accent">Edit src/preview.html for instant reload</Badge>
              </div>
              <div className="pg-ide-row">
                <FileExplorer
                  nodes={MOCK_FILE_TREE}
                  activePath={activeFilePath}
                  onSelectFile={(n) => {
                    if (files.some((f) => f.path === n.path)) setActiveFilePath(n.path);
                  }}
                />
                <CodeEditor
                  files={files}
                  activePath={activeFilePath}
                  onSelectTab={setActiveFilePath}
                  onChangeContent={handleUpdateFile}
                  onResetFile={handleResetFile}
                />
                <LivePreview html={previewHtml} height={310} />
              </div>
            </div>

            <div>
              <div className="pg-section-head">
                <h2>AI Agent Pipeline</h2>
                <button type="button" className="nk-btn nk-btn--primary nk-btn--sm" onClick={runAgentSimulation} disabled={simRunning}>
                  <Play size={13} />
                  {simRunning ? "Simulating..." : "Run Agent Simulation"}
                </button>
              </div>
              <div className="pg-grid-3" style={{ marginBottom: "1rem" }}>
                {agents.map((ag) => (
                  <AgentCard
                    key={ag.id}
                    agent={ag}
                    onToggleRun={(id) =>
                      setAgents((prev) =>
                        prev.map((item) =>
                          item.id === id
                            ? { ...item, status: item.status === "running" ? "idle" : "running" }
                            : item
                        )
                      )
                    }
                  />
                ))}
              </div>
              <WorkflowCanvas
                nodes={wfNodes}
                edges={wfEdges}
                selectedNodeId={selectedNodeId}
                onSelectNode={(n) => setSelectedNodeId(n.id)}
              />
            </div>
          </>
        )}

        {/* ===================== 1. AI CHAT INTERFACE ===================== */}
        {section === "chat" && (
          <>
            <AIChatInterface
              messages={messages}
              isGenerating={isGenerating}
              onSend={handleSendPrompt}
              onStop={stopStream}
              onRegenerate={() => handleSendPrompt("Regenerate the last NextDive component response")}
              chips={[
                { label: "Stream Markdown", prompt: "Show a streaming TypeScript hook with markdown" },
                { label: "Animate Tool Call", prompt: "Inspect workspace tokens and generate a badge" },
                { label: "Explain Voice API", prompt: "How does useVoiceEngine read live microphone bands?" },
              ]}
            />

            <div className="pg-grid-2">
              <Panel padding="md">
                <div className="pg-section-head">
                  <h2>Thinking, Streaming &amp; Actions</h2>
                  <Badge tone="accent">Standalone exports</Badge>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <ThinkingIndicator
                    mode="thinking"
                    trace="Evaluating token contrast ratios against #1B182C Deep Space background..."
                    defaultOpen
                  />
                  <div className="nk-msg-bubble">
                    <StreamingText
                      text="StreamingText reveals AI tokens smoothly with an electric purple cursor."
                      streaming
                      intervalMs={35}
                    />
                  </div>
                  <MessageActions textToCopy="Copied from @vsforce/next-kit/chat!" onRegenerate={() => {}} />
                </div>
              </Panel>

              <Panel padding="md">
                <div className="pg-section-head">
                  <h2>Tool Calling States</h2>
                  <Badge tone="info">running · success · error</Badge>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <ToolCallCard
                    tool={{
                      id: "demo-run",
                      name: "run_typecheck",
                      status: "running",
                      args: { project: "packages/next-kit" },
                    }}
                  />
                  <ToolCallCard
                    defaultExpanded
                    tool={{
                      id: "demo-ok",
                      name: "patch_component",
                      status: "success",
                      durationMs: 92,
                      args: { file: "src/voice/AudioLevelBars.tsx" },
                      result: "Updated 14-column segmented equalizer",
                    }}
                  />
                  <ToolCallCard
                    tool={{
                      id: "demo-err",
                      name: "connect_remote_db",
                      status: "error",
                      durationMs: 310,
                      result: "ECONNREFUSED 127.0.0.1:5432",
                    }}
                  />
                </div>
              </Panel>
            </div>

            <Panel padding="md">
              <div className="pg-section-head">
                <h2>MarkdownRenderer + Syntax Highlighting</h2>
              </div>
              <MarkdownRenderer
                content={`### Token-Driven Styling\n\nEvery component uses semantic \`--nk-*\` tokens:\n\n- **Deep Space** \`#1B182C\` for surfaces\n- **Neon Purple** \`#8B5CF6\` for primary actions\n\n\`\`\`tsx\nexport const accent = "#8B5CF6";\nexport function greet(name: string): string {\n  return \`Welcome to \${name}\`;\n}\n\`\`\``}
              />
            </Panel>
          </>
        )}

        {/* ===================== 2. VOICE INTERACTION LAB ===================== */}
        {section === "voice" && (
          <>
            <Panel variant="glow" padding="md">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className={`nk-btn ${voice.micActive ? "nk-btn--danger" : "nk-btn--primary"}`}
                    onClick={() => void voice.toggleMic()}
                  >
                    <Mic size={15} />
                    {voice.micActive ? "Stop Microphone" : "Start Live Microphone"}
                  </button>
                  <button
                    type="button"
                    className="nk-btn"
                    onClick={() =>
                      voice.state === "speaking"
                        ? voice.stopSpeaking()
                        : voice.speakText(
                            "Merhaba! NextDive ses arayüzü aktif. Şu an gerçek zamanlı dalga formu ve ses kutucuklarını test ediyorsun."
                          )
                    }
                  >
                    <Volume2 size={15} />
                    {voice.state === "speaking" ? "Stop Test Speech" : "Speak Turkish Demo"}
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
                  <span>Gain: {voice.sensitivity.toFixed(1)}x</span>
                  <input
                    type="range"
                    min={0.5}
                    max={3}
                    step={0.1}
                    value={voice.sensitivity}
                    onChange={(e) => voice.setSensitivity(Number(e.target.value))}
                    style={{ accentColor: "var(--nk-accent)" }}
                  />
                  <Badge tone="info">{Math.round(voice.level * 100)}%</Badge>
                </label>
              </div>
            </Panel>

            <div className="pg-grid-2">
              <div className="pg-desktop-stage" data-nk-theme="light">
                <DesktopAssistantWidget
                  theme="light"
                  state={voice.state}
                  level={voice.level}
                  onToggle={() => void voice.toggleMic()}
                />
              </div>
              <div className="pg-desktop-stage" data-nk-theme="dark">
                <DesktopAssistantWidget
                  theme="dark"
                  state={voice.state}
                  level={voice.level}
                  onToggle={() => void voice.toggleMic()}
                />
              </div>
            </div>

            <div className="pg-grid-2">
              <VoiceInteractionPanel engine={voice} avatarMode="orb" />
              <VoiceInteractionPanel engine={voice} avatarMode="mic" />
            </div>

            <div className="pg-grid-3">
              <Panel padding="md" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.9rem" }}>
                <div className="pg-section-head" style={{ width: "100%" }}>
                  <h2>AudioLevelBars (Kutucuklar)</h2>
                </div>
                <AudioLevelBars bands={voice.bands} columns={14} rows={8} />
              </Panel>

              <Panel padding="md" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.2rem" }}>
                <div className="pg-section-head" style={{ width: "100%" }}>
                  <h2>MicrophoneButton</h2>
                </div>
                <div style={{ padding: "1.25rem 0" }}>
                  <MicrophoneButton state={voice.state} level={voice.level} onClick={() => void voice.toggleMic()} />
                </div>
              </Panel>

              <Panel padding="md" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}>
                <div className="pg-section-head" style={{ width: "100%" }}>
                  <h2>VoiceAvatar (Orbital AI)</h2>
                </div>
                <VoiceAvatar state={voice.state} level={voice.level} size={172} onClick={() => void voice.toggleMic()} />
              </Panel>
            </div>

            <div className="pg-grid-2">
              <Panel padding="md">
                <div className="pg-section-head">
                  <h2>RealtimeWaveform (Spectrum Bars)</h2>
                </div>
                <RealtimeWaveform bands={voice.bands} state={voice.state} variant="bars" height={80} />
              </Panel>

              <Panel padding="md">
                <div className="pg-section-head">
                  <h2>RealtimeWaveform (Oscilloscope Line)</h2>
                </div>
                <RealtimeWaveform bands={voice.bands} waveform={voice.waveform} state={voice.state} variant="line" height={80} />
              </Panel>
            </div>

            <Panel padding="md">
              <div className="pg-section-head">
                <h2>VoiceStateBadge States</h2>
              </div>
              <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
                <VoiceStateBadge state="idle" />
                <VoiceStateBadge state="listening" liveMic />
                <VoiceStateBadge state="thinking" />
                <VoiceStateBadge state="speaking" />
              </div>
            </Panel>
          </>
        )}

        {/* ===================== 3. DEVELOPER IDE ===================== */}
        {section === "dev" && (
          <>
            <div className="pg-ide-row">
              <FileExplorer
                nodes={MOCK_FILE_TREE}
                activePath={activeFilePath}
                onSelectFile={(n) => {
                  if (files.some((f) => f.path === n.path)) setActiveFilePath(n.path);
                }}
              />
              <CodeEditor
                files={files}
                activePath={activeFilePath}
                onSelectTab={setActiveFilePath}
                onChangeContent={handleUpdateFile}
                onResetFile={handleResetFile}
              />
              <LivePreview html={previewHtml} height={320} />
            </div>

            <div className="pg-grid-2">
              <CodeGenerationPanel
                fileName="src/components/LiveAudioHUD.tsx"
                promptSummary="Streaming generated Voice HUD using @vsforce/next-kit/voice tokens"
                generatedCode={MOCK_GENERATED_CODE}
                onApply={handleApplyGenerated}
                onDiscard={() => {}}
              />
              <TerminalPanel />
            </div>

            <DiffViewer
              fileName="src/components/VoiceMeter.tsx"
              before={MOCK_DIFF_BEFORE}
              after={MOCK_DIFF_AFTER}
              onAccept={() => {}}
              onReject={() => {}}
            />
          </>
        )}

        {/* ===================== 4. AI AGENTS ===================== */}
        {section === "agent" && (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <AgentStatusBadge status="idle" />
                <AgentStatusBadge status="planning" />
                <AgentStatusBadge status="running" />
                <AgentStatusBadge status="waiting" />
                <AgentStatusBadge status="completed" />
                <AgentStatusBadge status="failed" />
              </div>
              <div style={{ display: "flex", gap: "0.45rem" }}>
                <button
                  type="button"
                  className="nk-btn nk-btn--sm"
                  onClick={() => {
                    setAgents(INITIAL_AGENTS);
                    setWfNodes(INITIAL_WF_NODES);
                    setWfEdges(INITIAL_WF_EDGES);
                    setTaskSteps(INITIAL_TASK_STEPS);
                    setTimeline(INITIAL_TIMELINE_EVENTS);
                  }}
                >
                  <RotateCcw size={13} /> Reset
                </button>
                <button type="button" className="nk-btn nk-btn--primary nk-btn--sm" onClick={runAgentSimulation} disabled={simRunning}>
                  <Sparkles size={13} />
                  {simRunning ? "Running Pipeline..." : "Run Agent Simulation"}
                </button>
              </div>
            </div>

            <div className="pg-grid-3">
              {agents.map((ag) => (
                <AgentCard
                  key={ag.id}
                  agent={ag}
                  onToggleRun={(id) =>
                    setAgents((prev) =>
                      prev.map((item) =>
                        item.id === id
                          ? { ...item, status: item.status === "running" ? "idle" : "running" }
                          : item
                      )
                    )
                  }
                />
              ))}
            </div>

            <WorkflowCanvas
              nodes={wfNodes}
              edges={wfEdges}
              selectedNodeId={selectedNodeId}
              onSelectNode={(n) => setSelectedNodeId(n.id)}
            />

            {selectedNode && (
              <Panel padding="sm" variant="elevated">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap", fontSize: "0.82rem" }}>
                  <span>
                    Selected node: <strong>{selectedNode.label}</strong> ({selectedNode.kind}) — {selectedNode.subtitle}
                  </span>
                  <AgentStatusBadge status={selectedNode.status} />
                </div>
              </Panel>
            )}

            <div className="pg-grid-2">
              <TaskProgress steps={taskSteps} />
              <ToolExecutionTimeline events={timeline} />
            </div>
          </>
        )}
      </main>
    </div>
    </MotionProvider>
  );
};
