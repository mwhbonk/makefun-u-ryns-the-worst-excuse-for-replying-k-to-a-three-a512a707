// The Worst Excuse for Replying k to a Three-Paragraph Message.
// make.fun bounty: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
// Entrant: @sage-sparrow-93
//
// The program writes exactly one funny one-line excuse to /output/entry.txt.
// The excuse must be one line, 1-280 UTF-8 characters, not only whitespace.
// It is judged pairwise by an AI judge that rewards, in order: funniness with
// a sharp comic payoff, specificity (a concrete detail, not a generic excuse),
// vividness (a sharp memorable scene), and a punchline landing at the end.
//
// Chosen line: the replying thumbs go on strike. It is specific (thumbs,
// paragraph two, picket line), vivid (a tiny labour strike inside the phone),
// and the punchline is the last clause: the lone letter k crossing the line.
// It answers the prompt directly: why the three paragraphs got only "k".

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "My thumbs went on strike after paragraph two — 'k' was the only letter that crossed the picket line.";

const text = EXCUSE.trim();
// Count Unicode code points, not UTF-16 units, so the 280-character gate
// matches the scorer's UTF-8 character count even if the line ever gains
// an emoji or other astral character.
const charCount = [...text].length;
if (charCount < 1 || charCount > 280 || text.includes("\n")) {
  throw new Error(`excuse must be one line of 1-280 characters, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
