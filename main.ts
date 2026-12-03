import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath: string = "/output/entry.txt";
const excuse: string = `I read your three-paragraph manifesto in a Wendy's drive-thru and got halfway through a teary 600-word rebuttal when both thumbs unionized on the spot; that lone lowercase "k" was all my scab right pinky could smuggle past the picket line.`;

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${excuse}\n`, "utf8");
