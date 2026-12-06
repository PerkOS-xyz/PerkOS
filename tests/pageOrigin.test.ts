import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { PAGE_ORIGIN } from "../app/lib/pageOrigin";

/**
 * perkos.xyz serves the landing site. The app's pages live at
 * cloud.perkos.xyz, so their canonical and share URLs must resolve there and
 * not against the perkos.xyz origin the agent contracts use.
 */
describe("page origin", () => {
  it("is the app's own host", () => {
    expect(PAGE_ORIGIN).toBe("https://cloud.perkos.xyz");
  });

  it("is the base for page canonicals and the share URL in the root layout", () => {
    const layout = readFileSync(join(process.cwd(), "app", "layout.tsx"), "utf8");
    expect(layout).toContain("metadataBase: new URL(PAGE_ORIGIN)");
    expect(layout).not.toContain("metadataBase: new URL(CANONICAL_URL)");
    expect(layout).toMatch(/openGraph: \{[^}]*url: PAGE_ORIGIN/);
  });
});
