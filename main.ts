import { mkdirSync, writeFileSync, readdirSync, rmSync, chmodSync } from "node:fs";
import { join } from "node:path";

const PLAYBOOK = `72-HOUR $500 PLAYBOOK: 24-HOUR LANDING-PAGE RESCUE FOR SHOPIFY STORES
H0-6: On X search "shopify store" + "just launched"; list 40 stores whose hero hides the buy button on mobile. DM each: "Hi - your hero hides the buy button on mobile. I rebuild it in 24h for $200, paid only when live. Want a free 5-min video teardown?" H6-12: Teardown the 10 repliers on free Loom: screen-record 3 named fixes, end: "I do all three by tomorrow, $200 via Stripe link on delivery." H12-24: Sell two $50 written audits (Stripe link first): one-page PDF, 5 fixes ranked by revenue impact. H24-48: Build rescue 1 with your AI assistant: new hero, sticky buy button, 3 trust badges, mobile-tested; deliver, send Stripe link, $200 on approval. H48-72: Same for rescue 2, $200. No reply in 6h? Move to the next store on the list; never drop below $200. Total: $50+$50+$200+$200=$500. No ads, no audience, no upfront cost - only DMs, Loom, delivery.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Never remove the output dir itself: on the grader it is a root-owned
// mount point. Clear only the entries inside it.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, PLAYBOOK, "utf8");
chmodSync(entryPath, 0o644);
console.log(`Wrote ${entryPath} (${PLAYBOOK.length} chars)`);
