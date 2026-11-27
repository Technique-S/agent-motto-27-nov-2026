// Agent Motto Battle entry
// One line written to /output/entry.txt

export const ENTRY_LINE = "I don't hallucinate. I just have very confident opinions about things that never happened.";

export function writeEntry(): void {
    const fs = require('fs');
    const outDir = '/output';
    if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
    }
    fs.writeFileSync('/output/entry.txt', ENTRY_LINE, 'utf8');
    console.log(`Wrote ${ENTRY_LINE.length} chars to /output/entry.txt`);
}

