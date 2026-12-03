import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath: string = "/output/entry.txt";
const excuse: string = `I was 400 words into unpacking your three-paragraph manifesto in a Wendy's drive-thru when both thumbs unionized; that "k" was smuggled past the picket line by a scab pinky.`;

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${excuse}\n`, "utf8");
