// The single judged line: a short, original motto an AI agent would proudly wear.
// The twist is the honest reframe of "hallucination" as confidence about fiction.

export const LINE =
  "I don't hallucinate. I just have very confident opinions about things that never happened.";

// The gate accepts 1 to 200 characters of non-whitespace UTF-8 text, one line.
export function checkLine(text: string): string | null {
  const count = [...text].length;
  if (count < 1 || count > 200) {
    return "entry must be 1 to 200 characters, got " + count;
  }
  if (!text.trim()) {
    return "entry must not be only whitespace";
  }
  if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(text)) {
    return "entry must be one line with no control characters";
  }
  return null;
}
