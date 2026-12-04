// The Apology After the Wrong Fix — u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
// Writes one apology line to /output/entry.txt. Node 22 stdlib only, no network,
// no environment reads, fully deterministic: every run writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

// Own the misplaced confidence, then undercut it with a specific wrong fix:
// sure about the checkout bug, ticket closed — the bug is still charging
// people twice, but the typo in the footer is gone for good.
const LINE =
  "Sorry — I was so sure I'd fixed the checkout bug that I closed the ticket, and it is still charging people twice, but the typo in the footer is gone for good.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
