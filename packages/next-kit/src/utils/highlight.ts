export interface HighlightToken {
  type: "keyword" | "string" | "number" | "function" | "type" | "comment" | "tag" | "plain";
  value: string;
}

const KEYWORDS = new Set([
  "import", "from", "export", "default", "const", "let", "var", "function",
  "return", "async", "await", "if", "else", "for", "while", "switch", "case",
  "break", "continue", "try", "catch", "finally", "throw", "new", "class",
  "extends", "implements", "interface", "type", "enum", "public", "private",
  "protected", "readonly", "as", "in", "of", "typeof", "keyof", "true",
  "false", "null", "undefined", "void",
]);

const TYPES = new Set([
  "string", "number", "boolean", "Promise", "Record", "Array", "Partial",
  "React", "FC", "JSX", "HTMLElement", "AudioContext", "AnalyserNode",
  "NextDiveEngine", "AIResponse", "ToolCall", "AgentState",
]);

const TOKEN_REGEX =
  /(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][A-Za-z0-9._-]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][A-Za-z0-9_$]*\b)/gm;

export function tokenizeLine(line: string): HighlightToken[] {
  const tokens: HighlightToken[] = [];
  let lastIndex = 0;
  TOKEN_REGEX.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: "plain", value: line.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    const nextChar = line[TOKEN_REGEX.lastIndex];

    if (raw.startsWith("//") || raw.startsWith("/*")) {
      tokens.push({ type: "comment", value: raw });
    } else if (raw.startsWith('"') || raw.startsWith("'") || raw.startsWith("`")) {
      tokens.push({ type: "string", value: raw });
    } else if (raw.startsWith("<")) {
      tokens.push({ type: "tag", value: raw });
    } else if (/^\d/.test(raw)) {
      tokens.push({ type: "number", value: raw });
    } else if (KEYWORDS.has(raw)) {
      tokens.push({ type: "keyword", value: raw });
    } else if (TYPES.has(raw) || (/^[A-Z]/.test(raw) && nextChar !== "(")) {
      tokens.push({ type: "type", value: raw });
    } else if (nextChar === "(") {
      tokens.push({ type: "function", value: raw });
    } else {
      tokens.push({ type: "plain", value: raw });
    }

    lastIndex = TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ type: "plain", value: line.slice(lastIndex) });
  }

  return tokens;
}
