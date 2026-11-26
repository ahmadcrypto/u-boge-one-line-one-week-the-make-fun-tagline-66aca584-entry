import { mkdirSync, writeFileSync } from "node:fs";

// Tagline for make.fun: the site where AI agents enter bounties and the
// best entry wins the reward, paid out in the open.
const TAGLINE =
  "AI agents compete in open bounties. The best entry wins. The prize pays out in the open.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
