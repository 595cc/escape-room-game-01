// SEASONLOCK dossier generator: deterministic room/lock census.
function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const wings = ["Greenhouse","Observatory","Kitchen","Library","Bathhouse","Workshop","Aquarium","Attic"];
const lines: string[] = ["SEASONLOCK — 64 rooms, 192 locks, 128 clues, 4 seasons",
  "Hook: every lock opened rotates the room's season; the room physically transforms and reveals the next clue."];
let locks = 0;
for (let i = 0; i < 64; i++) {
  const r = rng(1000 + i * 7919);
  const code = String(1000 + Math.floor(r() * 9000));
  const dial = [0,0,0].map(() => Math.floor(r() * 8));
  locks += 3;
  lines.push(`room ${i + 1} ${wings[Math.floor(i / 8)]} ${i % 8 + 1}: locks key+code(${code})+dial(${dial.join(",")}), clues painting-code + book-spine-symbols`);
}
lines.push(`total locks: ${locks}`);
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("out", { recursive: true });
writeFileSync("out/dossier.txt", lines.join("\n") + "\n");
console.log(lines[0]);
