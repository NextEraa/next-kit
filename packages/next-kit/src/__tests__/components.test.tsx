import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  AgentCard,
  AgentStatusBadge,
  AudioLevelBars,
  DesktopAssistantWidget,
  DiffViewer,
  FileExplorer,
  MarkdownRenderer,
  MicrophoneButton,
  TaskProgress,
  TerminalPanel,
  ThinkingIndicator,
  ToolCallCard,
  VoiceStateBadge,
  WorkflowCanvas,
} from "../index";

describe("@vsforce/next-kit component library", () => {
  it("renders Chat MarkdownRenderer, ThinkingIndicator, and expandable ToolCallCard", () => {
    render(
      <div>
        <ThinkingIndicator mode="thinking" trace="Checking AST..." />
        <ToolCallCard
          tool={{
            id: "t1",
            name: "scan_files",
            status: "success",
            durationMs: 44,
            args: { dir: "src" },
            result: "OK",
          }}
        />
        <MarkdownRenderer content={"### Heading\n\nHello **NextDive**\n\n```ts\nconst x = 42;\n```"} />
      </div>
    );

    expect(screen.getByText("Heading")).toBeInTheDocument();
    expect(screen.getByText("scan_files")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /scan_files/i }));
    expect(screen.getByText("OK")).toBeInTheDocument();
  });

  it("renders Voice AudioLevelBars, MicrophoneButton, and VoiceStateBadge", () => {
    const onClick = vi.fn();
    render(
      <div>
        <VoiceStateBadge state="listening" liveMic />
        <MicrophoneButton state="listening" level={0.65} onClick={onClick} />
        <AudioLevelBars bands={[0.2, 0.5, 0.8, 0.4]} columns={8} rows={6} />
        <DesktopAssistantWidget state="thinking" statusText="Connecting..." level={0.4} theme="light" />
      </div>
    );

    expect(screen.getByText("Listening (Live Mic)")).toBeInTheDocument();
    expect(screen.getByText("Connecting...")).toBeInTheDocument();
    expect(screen.getByRole("meter", { name: "Audio level meter" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Toggle microphone" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("renders interactive Developer FileExplorer, TerminalPanel, and DiffViewer", () => {
    const onSelect = vi.fn();
    render(
      <div>
        <FileExplorer
          nodes={[
            {
              id: "f1",
              name: "Home.tsx",
              path: "src/Home.tsx",
              kind: "file",
            },
          ]}
          onSelectFile={onSelect}
        />
        <TerminalPanel />
        <DiffViewer fileName="Home.tsx" before="const a = 1;" after="const a = 2;" />
      </div>
    );

    fireEvent.click(screen.getByRole("button", { name: "Home.tsx" }));
    expect(onSelect).toHaveBeenCalledOnce();

    const input = screen.getByLabelText("Terminal command input");
    fireEvent.change(input, { target: { value: "help" } });
    fireEvent.submit(input.closest("form")!);
    expect(screen.getByText(/Available commands:/i)).toBeInTheDocument();

    expect(screen.getByText("+1")).toBeInTheDocument();
    expect(screen.getByText("-1")).toBeInTheDocument();
  });

  it("renders AI Agent Card, StatusBadge, WorkflowCanvas, and TaskProgress", () => {
    const onSelectNode = vi.fn();
    render(
      <div>
        <AgentStatusBadge status="running" />
        <AgentCard
          agent={{
            id: "a1",
            name: "Builder",
            role: "Synthesizer",
            model: "NextDive Ultra",
            status: "running",
            currentTask: "Building voice engine",
            progress: 70,
          }}
        />
        <WorkflowCanvas
          nodes={[
            { id: "n1", label: "Trigger", kind: "trigger", status: "completed", x: 10, y: 10 },
            { id: "n2", label: "Builder", kind: "agent", status: "running", x: 240, y: 10 },
          ]}
          edges={[{ id: "e1", from: "n1", to: "n2", active: true }]}
          onSelectNode={onSelectNode}
        />
        <TaskProgress
          steps={[
            { id: "s1", label: "Tokens", status: "completed" },
            { id: "s2", label: "Voice", status: "running" },
          ]}
        />
      </div>
    );

    expect(screen.getByText("Building voice engine")).toBeInTheDocument();
    expect(screen.getByText("1/2 · 50%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Trigger/i }));
    expect(onSelectNode).toHaveBeenCalledOnce();
  });
});
