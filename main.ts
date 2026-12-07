import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `$38 for the best meal in town, eaten slowly, tip included; $27 for a motel room—hot shower, clean sheets, locked door; $20 wired to my sister: 'for the kids, don't ask'; $10 bus fare to nowhere familiar; $5 for coffee at dawn. Last $100, spent like a person.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
