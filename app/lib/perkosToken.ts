/**
 * The official PERKOS contracts, one source for /tokens, /investors, the
 * JSON-LD and llms.txt.
 *
 * Three native launches with no bridge between them: Solana, Base and
 * Robinhood Chain.
 *
 * Never add a price, a market cap or a "buy" link here.
 */
export type PerkosContract = {
  chain: string;
  address: string;
  decimals: number;
  /** Human-readable supply; omitted where it changes (a bridged balance). */
  supply?: string;
  kind: "native" | "bridged";
  origin: string;
  explorer: string;
  /** Explorer name for the link text, e.g. "View on Basescan". */
  explorerName: string;
  /**
   * The chain's official logo, served from /public/chains and never edited.
   * Sources: Base brand kit (github.com/base/brand-kit, TheSquare blue),
   * Robinhood Chain brand assets v1 (docs.robinhood.com/chain/brand-guidelines,
   * feather symbol, black on Robin Neon) and solana.com/branding (logomark).
   */
  logo: { src: string; tile?: string };
  /** One extra verifiable fact, shown under the contract. */
  note?: string;
};

// The page shows the contracts in this order, Solana first.
export const PERKOS_CONTRACTS: PerkosContract[] = [
  {
    chain: "Solana",
    address: "GvZ9UXZm8U14uZNi7hBN5cY2iUta7stArZE486yHe2nA",
    decimals: 6,
    // Burns lower this supply over time (925,075,444 on 2026-10-09,
    // 925,070,570 on 2026-11-12), so a fixed figure goes stale.
    supply: "About 925 million",
    kind: "native",
    origin: "Launched by PerkOS through ClawPump on Pump.fun, September 2026.",
    explorer: "https://solscan.io/token/GvZ9UXZm8U14uZNi7hBN5cY2iUta7stArZE486yHe2nA",
    explorerName: "Solscan",
    logo: { src: "/chains/solana.svg" },
    // Checked on chain 2026-11-14: mintAuthority and freezeAuthority are null.
    note: "Mint and freeze authority: disabled.",
  },
  {
    chain: "Base",
    address: "0xF714E60f85497D70508F7E356b5DB80e64539BA3",
    decimals: 18,
    supply: "100,000,000,000",
    kind: "native",
    origin: "Launched by the community through Bankr, February 2026.",
    explorer: "https://basescan.org/token/0xF714E60f85497D70508F7E356b5DB80e64539BA3",
    explorerName: "Basescan",
    logo: { src: "/chains/base.svg" },
  },
  {
    chain: "Robinhood Chain",
    address: "0x56663EcFbe0547B493d348D5fc30De521864Eba3",
    decimals: 18,
    supply: "100,000,000,000",
    kind: "native",
    origin: "Launched by PerkOS through Bankr, July 2026.",
    explorer: "https://robinhoodchain.blockscout.com/token/0x56663EcFbe0547B493d348D5fc30De521864Eba3",
    explorerName: "Blockscout",
    logo: { src: "/chains/robinhood-chain.png" },
  },
];

export const PERKOS_COINGECKO_URL = "https://www.coingecko.com/en/coins/perkos";

/**
 * One line that every surface can repeat word for word. Not "community
 * token": the community launched only the Base token;
 * PerkOS launched the Solana and Robinhood Chain tokens.
 */
export const PERKOS_TOKEN_SUMMARY =
  "PERKOS is the token of the PerkOS ecosystem. It was launched on Base, Robinhood Chain and Solana as three separate tokens with no bridge between them. PerkOS is priced in USDC and does not require PERKOS.";
