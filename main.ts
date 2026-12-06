import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "LOCK-3: same Milo, sound & look every scene.",
  "Tools: Midjourney v6→Runway Gen-4 I2V→ElevenLabs→Suno→CapCut.",
  "Template: [LOCK]+action+light+camera.",
  "1)CHARACTER: Sheet grid 'Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar-style 3D, soft warm light.' Seed 4217 always. Every scene: sheet as Character Ref 0.85 + that text verbatim. Never reword.",
  "2)SOUND: Milo=ElevenLabs fixed voice 'warm soft meow.' Rain bed -18dB all scenes. Piano C-major 72bpm same motif; S2 +sparkle chimes only.",
  "3)QUALITY: 9:16 1080x1920,24fps,5s/scene,Motion 4/10,slow push-in. Suffix always: 'Pixar-style 3D, soft warm lighting, clean fur, no text/morph.'",
  "Flow: sheet→S1 still→animate→last frame starts next→sound→export.",
  "S1:[LOCK] walks alone in gentle rain, unlit lantern by paw.",
  "S2:[LOCK] lantern glows gold, rain to sparkles, looks up.",
  "S3:[LOCK] under a big umbrella with friends, shared warm light.",
  "Carry: seed+ref+voice+bed+style fixed; change only action/light. Check frame1 vs sheet; reject drift.",
];

const text = lines.join("\n");
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} outside 1-1000`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", text, "utf8");
}

console.log(text.length);
