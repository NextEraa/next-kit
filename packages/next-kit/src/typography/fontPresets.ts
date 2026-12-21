export type FontPresetId =
  | "swiss-minimal"
  | "editorial-tech"
  | "geometric-studio"
  | "soft-humanist"
  | "neo-grotesque";

export interface FontPreset {
  id: FontPresetId;
  name: string;
  vibe: string;
  displayLabel: string;
  bodyLabel: string;
  monoLabel: string;
  displayStack: string;
  bodyStack: string;
  monoStack: string;
  googleFontsHref: string;
}

export const FONT_PRESETS: FontPreset[] = [
  {
    id: "swiss-minimal",
    name: "Swiss Minimal",
    vibe: "Linear / Vercel / OpenAI desktop clarity",
    displayLabel: "Inter",
    bodyLabel: "Inter",
    monoLabel: "JetBrains Mono",
    displayStack: '"Inter", system-ui, -apple-system, sans-serif',
    bodyStack: '"Inter", system-ui, -apple-system, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "editorial-tech",
    name: "Editorial Tech",
    vibe: "Apple / Notion editorial landing hero + crisp UI",
    displayLabel: "Instrument Serif",
    bodyLabel: "Plus Jakarta Sans",
    monoLabel: "JetBrains Mono",
    displayStack: '"Instrument Serif", Georgia, serif',
    bodyStack: '"Plus Jakarta Sans", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "geometric-studio",
    name: "Geometric Studio",
    vibe: "Modern AI product site with sharp display geometry",
    displayLabel: "Space Grotesk",
    bodyLabel: "DM Sans",
    monoLabel: "JetBrains Mono",
    displayStack: '"Space Grotesk", system-ui, sans-serif',
    bodyStack: '"DM Sans", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "soft-humanist",
    name: "Soft Humanist",
    vibe: "Warm, ultra-soft rounded dark & light companion UI",
    displayLabel: "Sora",
    bodyLabel: "Manrope",
    monoLabel: "Fira Code",
    displayStack: '"Sora", system-ui, sans-serif',
    bodyStack: '"Manrope", system-ui, sans-serif',
    monoStack: '"Fira Code", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Manrope:wght@400;500;600;700&family=Fira+Code:wght@400;500&display=swap",
  },
  {
    id: "neo-grotesque",
    name: "Neo Grotesque",
    vibe: "Bold launch-page display statement + clean technical copy",
    displayLabel: "Syne",
    bodyLabel: "Plus Jakarta Sans",
    monoLabel: "IBM Plex Mono",
    displayStack: '"Syne", system-ui, sans-serif',
    bodyStack: '"Plus Jakarta Sans", system-ui, sans-serif',
    monoStack: '"IBM Plex Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Syne:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap",
  },
];

export function applyFontPreset(presetId: FontPresetId, target?: HTMLElement): FontPreset {
  const preset = FONT_PRESETS.find((p) => p.id === presetId) ?? FONT_PRESETS[0];
  if (typeof document !== "undefined") {
    const el = target ?? document.documentElement;
    el.style.setProperty("--nk-font-display", preset.displayStack);
    el.style.setProperty("--nk-font-sans", preset.bodyStack);
    el.style.setProperty("--nk-font-mono", preset.monoStack);
  }
  return preset;
}
