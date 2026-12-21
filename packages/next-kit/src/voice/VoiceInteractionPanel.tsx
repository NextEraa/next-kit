import React from "react";
import { Mic, MicOff, Volume2 } from "lucide-react";
import { Panel } from "../primitives/Panel";
import { cn } from "../utils/cn";
import { AudioLevelBars } from "./AudioLevelBars";
import { MicrophoneButton } from "./MicrophoneButton";
import { RealtimeWaveform } from "./RealtimeWaveform";
import { VoiceAvatar } from "./VoiceAvatar";
import { VoiceStateBadge } from "./VoiceStateBadge";
import type { VoiceEngineResult, VoiceState } from "./useVoiceEngine";

export interface VoiceInteractionPanelProps {
  engine: VoiceEngineResult;
  avatarMode?: "orb" | "mic";
  logoSrc?: string;
  showEqualizer?: boolean;
  showControls?: boolean;
  demoReplyText?: string;
  className?: string;
}

export const VoiceInteractionPanel: React.FC<VoiceInteractionPanelProps> = ({
  engine,
  avatarMode = "orb",
  logoSrc,
  showEqualizer = true,
  showControls = true,
  demoReplyText = "NextEraa ses motoru aktif. Mikrofon seviyesi ve dalga formu yumuşak modda çalışıyor.",
  className,
}) => {
  const states: VoiceState[] = ["idle", "listening", "thinking", "speaking"];

  return (
    <Panel variant="brackets" padding="none" className={cn("nk-voice-panel", className)}>
      <VoiceStateBadge state={engine.state} liveMic={engine.micActive} />

      <div className="nk-voice-transcript" aria-live="polite">
        {engine.transcript}
      </div>

      {avatarMode === "orb" ? (
        <VoiceAvatar
          state={engine.state}
          level={engine.level}
          size={172}
          logoSrc={logoSrc}
          onClick={() => void engine.toggleMic()}
        />
      ) : (
        <div style={{ padding: "1.25rem 0" }}>
          <MicrophoneButton
            state={engine.state}
            level={engine.level}
            onClick={() => void engine.toggleMic()}
          />
        </div>
      )}

      <RealtimeWaveform bands={engine.bands} waveform={engine.waveform} state={engine.state} height={56} />

      {showEqualizer && <AudioLevelBars bands={engine.bands} columns={14} rows={7} />}

      {engine.micError && (
        <div style={{ fontSize: "0.74rem", color: "var(--nk-status-warning)", maxWidth: "36ch" }}>
          {engine.micError}
        </div>
      )}

      {showControls && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", justifyContent: "center" }}>
          <button
            type="button"
            className={cn("nk-btn nk-btn--sm", engine.micActive ? "nk-btn--danger" : "nk-btn--primary")}
            onClick={() => void engine.toggleMic()}
          >
            {engine.micActive ? <MicOff size={13} /> : <Mic size={13} />}
            {engine.micActive ? "Stop Mic" : "Live Mic"}
          </button>

          <button
            type="button"
            className="nk-btn nk-btn--sm"
            onClick={() =>
              engine.state === "speaking" ? engine.stopSpeaking() : engine.speakText(demoReplyText)
            }
          >
            <Volume2 size={13} />
            {engine.state === "speaking" ? "Stop Speech" : "Test Speak"}
          </button>

          {states.map((s) => (
            <button
              key={s}
              type="button"
              className={cn("nk-btn nk-btn--sm", engine.state === s && "nk-icon-btn--active")}
              onClick={() => {
                if (engine.micActive && s !== "listening") engine.stopMic();
                engine.setState(s);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </Panel>
  );
};
