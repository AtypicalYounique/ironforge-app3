import { useEffect, useMemo, useState } from "react";
import "./styles.css";
import { BRAND } from "./brand";

// 36 questions: 12 beginner + 12 intermediate + 12 expert. 4 choices each.
// Length parity: max/min char count of choices per difficulty band stays within 0.90-1.10.
// Distractors lean on real Solana competitor / tooling names: Helius, QuickNode, Alchemy,
// Triton One, Syndica, Hellomoon, Shyft, Solscan, Solana Beach. Real Solana terms used as
// wrong-answer noise: Geyser, Yellowstone, Jito-Solana, Firedancer, Anchor, Solana Pay, Metaplex.

type Question = {
  id: string;
  level: "beginner" | "intermediate" | "expert";
  topic: string;
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

const BANK: Question[] = [
  // ───────── BEGINNER (12) · 5 fun-facts, 5 products, 2 industry ─────────
  {
    id: "b1",
    level: "beginner",
    topic: "company-fun-facts",
    q: "Who founded Ironforge and serves as its CEO?",
    options: [
      "Italo Casas, a former Node.js core team contributor today",
      "Mert Mumtaz, the chief executive of the Helius Labs team",
      "Anatoly Yakovenko, the chief architect of the Solana Labs",
      "Lucas Bruder, the chief executive of the Jito Labs team",
    ],
    answer: 0,
    explain:
      "Per LinkedIn and the Ironforge pre-seed announcement, Italo Casas (italoacasas) founded Ironforge and led it as CEO until the Sanctum acquisition.",
  },
  {
    id: "b2",
    level: "beginner",
    topic: "company-fun-facts",
    q: "In what year was Ironforge founded as a company?",
    options: [
      "2022, the year Italo Casas started Ironforge in Florida",
      "2018, the year Solana mainnet-beta went live for Ironforge",
      "2020, the year Phantom wallet shipped its first Solana app",
      "2024, the year Firedancer testnet client first hit Solana",
    ],
    answer: 0,
    explain:
      "Italo Casas's LinkedIn lists Ironforge from August 2022. Preqin's profile of Ironforge, Inc. lists 2022 as the founding year.",
  },
  {
    id: "b3",
    level: "beginner",
    topic: "company-fun-facts",
    q: "In which US state is Ironforge, Inc. headquartered?",
    options: [
      "Florida, where founder Italo Casas is based on LinkedIn",
      "California, where most Solana startups have their offices",
      "New York, where most Web3 venture investors are now based",
      "Wyoming, where many crypto LLCs file legal incorporation",
    ],
    answer: 0,
    explain:
      "Preqin lists Ironforge, Inc. as Florida-based. Italo Casas's LinkedIn shows him in the Miami / Fort Lauderdale area.",
  },
  {
    id: "b4",
    level: "beginner",
    topic: "company-fun-facts",
    q: "Who led the Ironforge pre-seed funding round of 2023?",
    options: [
      "Reciprocal Ventures led the Ironforge pre-seed round",
      "Paradigm Capital led the Ironforge pre-seed round",
      "Multicoin Capital led the Ironforge pre-seed round",
      "Andreessen Horowitz led the Ironforge pre-seed round",
    ],
    answer: 0,
    explain:
      "Per Ironforge's own pre-seed blog post (June 2023), Reciprocal Ventures led the round, with Hash3, 6th Man Ventures, Alchemy, Monoceros, and Portage participating.",
  },
  {
    id: "b5",
    level: "beginner",
    topic: "company-fun-facts",
    q: "Which Solana company acquired Ironforge in mid-2025?",
    options: [
      "Sanctum, the Solana liquid staking platform by Igneous",
      "Helius, the Solana RPC and developer tooling provider",
      "Triton One, a Solana validator and RPC infra provider",
      "Jito Labs, the Solana MEV and stake-pool bundle infra",
    ],
    answer: 0,
    explain:
      "Sanctum (also known as Igneous Labs), the Solana liquid-staking platform, acquired Ironforge on July 18, 2025, per Sanctum's blog and Blockworks.",
  },
  {
    id: "b6",
    level: "beginner",
    topic: "company-products",
    q: "What is Ironforge in the Solana developer stack?",
    options: [
      "A Solana-only DevOps platform with full RPC routing tools",
      "A Layer 2 zkEVM rollup operated by the ConsenSys core team",
      "A self-custody Solana wallet with built-in DEX swap menu",
      "An Ethereum mempool service marketed by Blocknative team",
    ],
    answer: 0,
    explain:
      "Ironforge is a Solana-only DevOps platform: RPC routing (Sequential and Parallel), firewall rules, observability, and transaction monitoring.",
  },
  {
    id: "b7",
    level: "beginner",
    topic: "company-products",
    q: "Which blockchain does Ironforge support exclusively?",
    options: [
      "Solana mainnet-beta only, never Ethereum or any L2 chain",
      "Ethereum mainnet only, not Solana or any L2 rollup chain",
      "Polygon and Arbitrum, not Solana or any other L1 network",
      "Base and Optimism, not Solana mainnet or any L1 networks",
    ],
    answer: 0,
    explain:
      "Ironforge is positioned as Solana-only. The platform does not advertise support for Ethereum or any L2 rollup.",
  },
  {
    id: "b8",
    level: "beginner",
    topic: "company-products",
    q: "What is Ironforge's published marketing tagline?",
    options: [
      "Your complete DevOps platform for Web3 (Ironforge tagline)",
      "The fastest Ethereum RPC service for production team setups",
      "An open-source Solana validator client built in Rust today",
      "A mempool data feed for Ethereum MEV searcher operators",
    ],
    answer: 0,
    explain:
      "Ironforge markets itself as 'Your complete DevOps platform for Web3'. The other lines describe Firedancer, Helius, or Blocknative.",
  },
  {
    id: "b9",
    level: "beginner",
    topic: "company-products",
    q: "What is the price of Ironforge's free plan tier?",
    options: [
      "$0 per month, with 100k Solana RPC requests included",
      "$9 per month, with 1M Solana RPC requests on free trial",
      "$19 per month, with 5M Solana RPC requests for indie devs",
      "$29 per month, with 10M Solana RPC requests after a trial",
    ],
    answer: 0,
    explain:
      "Per the Ironforge pricing page, the free tier is $0/mo with 100k requests, 2 RPC Endpoints, 1 team member, plus Discord support.",
  },
  {
    id: "b10",
    level: "beginner",
    topic: "company-products",
    q: "Which customer logos appear on the Ironforge homepage?",
    options: [
      "Solflare, Jupiter, Star Atlas, and Crossmint, on Solana",
      "Uniswap and OpenSea, the well-known Ethereum protocols",
      "Aave and ConsenSys, both Ethereum-only protocol stacks",
      "Polygon and Optimism, two Ethereum L2 ecosystem brands",
    ],
    answer: 0,
    explain:
      "Ironforge's homepage and Solana Compass profile list Solflare, Jupiter, Star Atlas, Crossmint, Triton One, Switchboard, and others as customers.",
  },
  {
    id: "b11",
    level: "beginner",
    topic: "industry",
    q: "What does the acronym RPC stand for in this context?",
    options: [
      "Remote Procedure Call, the JSON request-response protocol",
      "Real-time Priority Coin, a Solana priority fee bidding model",
      "Remote Public Channel, a public Solana validator node feed",
      "Routed Packet Cluster, a Solana mempool replication system",
    ],
    answer: 0,
    explain:
      "RPC stands for Remote Procedure Call. Solana RPC nodes serve JSON-RPC requests like getAccountInfo and sendTransaction.",
  },
  {
    id: "b12",
    level: "beginner",
    topic: "industry",
    q: "What is the typical Solana mainnet slot duration?",
    options: [
      "About 400 milliseconds per slot on Solana's mainnet-beta",
      "About 12 seconds per slot, like Ethereum mainnet finality",
      "About 2 seconds per slot, like Polygon proof-of-stake nodes",
      "About 60 seconds per slot, like an Avalanche subnet config",
    ],
    answer: 0,
    explain:
      "Solana targets ~400ms slots, much faster than Ethereum's 12s blocks. This shapes how RPC routing and confirmations behave.",
  },

  // ───────── INTERMEDIATE (12) · 5 fun-facts, 5 products, 2 industry ─────────
  {
    id: "i1",
    level: "intermediate",
    topic: "company-fun-facts",
    q: "How much did Ironforge raise in its 2023 pre-seed funding round?",
    options: [
      "$2.6M, announced in June 2023, led by Reciprocal Ventures of NYC",
      "$5.0M, announced in May 2023, led by Multicoin Capital fund of TX",
      "$8.5M, announced in July 2023, led by Paradigm Capital fund of SF",
      "$12.0M, announced in March 2023, led by Andreessen Horowitz of CA",
    ],
    answer: 0,
    explain:
      "Per Ironforge's own pre-seed blog post (June 12, 2023), Ironforge raised $2.6M with Reciprocal Ventures leading the pre-seed round.",
  },
  {
    id: "i2",
    level: "intermediate",
    topic: "company-fun-facts",
    q: "Which two angel investors backed Ironforge's 2023 pre-seed round?",
    options: [
      "Rodrigo Fernandez of Crossmint and Stepan Simkin of Squads Protocol",
      "Anatoly Yakovenko of Solana Labs and Raj Gokal of the Solana team",
      "Mert Mumtaz of Helius Labs and Lucas Bruder of the Jito Labs team",
      "Toly of Solana Labs and Armani Ferrante of Backpack Coral fund team",
    ],
    answer: 0,
    explain:
      "Ironforge's pre-seed blog names angels Rodrigo Fernandez (Crossmint) and Stepan Simkin (Squads Protocol) alongside the institutional investors.",
  },
  {
    id: "i3",
    level: "intermediate",
    topic: "company-fun-facts",
    q: "In which year and month was the Sanctum acquisition of Ironforge announced?",
    options: [
      "July 2025, when Sanctum publicly announced the all-cash Ironforge deal",
      "March 2025, when Sanctum publicly announced the all-cash Ironforge deal",
      "October 2024, when Sanctum publicly announced the all-stock Ironforge deal",
      "January 2025, when Sanctum publicly announced the all-stock Ironforge deal",
    ],
    answer: 0,
    explain:
      "Sanctum announced the acquisition of Ironforge on July 18, 2025, in an all-cash deal, per Sanctum's blog and Blockworks reporting.",
  },
  {
    id: "i4",
    level: "intermediate",
    topic: "company-fun-facts",
    q: "What did Ironforge founder Italo Casas do after the Sanctum acquisition?",
    options: [
      "He joined Jupiter Exchange as Chief Technology Officer in August 2025",
      "He joined Helius Labs as Chief Technology Officer in October 2025 USA",
      "He joined Triton One as Chief Technology Officer in November 2025 USA",
      "He joined Solana Foundation as Chief Technology Officer in July 2025",
    ],
    answer: 0,
    explain:
      "Per his LinkedIn, Italo Casas joined Jupiter Exchange as CTO in August 2025, immediately after the Sanctum acquisition closed.",
  },
  {
    id: "i5",
    level: "intermediate",
    topic: "company-fun-facts",
    q: "What share of Solana transaction volume did Ironforge handle at its peak?",
    options: [
      "Up to one-third of all Solana transaction volume, per the Sanctum post",
      "Up to one-half of all Solana transaction volume, per the Sanctum acq post",
      "Up to one-tenth of all Solana transaction volume, per the Sanctum acq post",
      "Up to one-fifth of all Solana transaction volume, per the Sanctum acq post",
    ],
    answer: 0,
    explain:
      "Sanctum's acquisition announcement and X post state Ironforge handled up to one-third of all Solana transaction volume at its peak.",
  },
  {
    id: "i6",
    level: "intermediate",
    topic: "company-products",
    q: "What are Ironforge's monthly request limits across the four plan tiers?",
    options: [
      "free 100k, hobby 1M, scale 250M, business 750M monthly Solana requests",
      "free 50k, hobby 500k, scale 100M, business 500M monthly Solana requests",
      "free 200k, hobby 2M, scale 500M, business 1B monthly Solana requests",
      "free 1M, hobby 10M, scale 100M, business 1B monthly Solana requests",
    ],
    answer: 0,
    explain:
      "Per the Ironforge pricing page: free 100k, hobby 1M, scale 250M, business 750M Solana RPC requests included per month.",
  },
  {
    id: "i7",
    level: "intermediate",
    topic: "company-products",
    q: "What is the published per-million overage rate above an Ironforge plan?",
    options: [
      "A flat $3 per million requests on hobby, scale, and business tiers",
      "A flat $1 per million requests on scale and business plan tiers only",
      "A flat $5 per million requests on hobby, scale, and business tiers",
      "A tiered $10 per million requests rate on the business plan tier",
    ],
    answer: 0,
    explain:
      "Overage is flat $3 per million requests above the plan's included quota on hobby, scale, and business tiers.",
  },
  {
    id: "i8",
    level: "intermediate",
    topic: "company-products",
    q: "What is the published monthly price of the Ironforge hobby plan?",
    options: [
      "$49 per month, with 1M Solana requests and 3 RPC Endpoints today",
      "$19 per month, with 1M Solana requests and 5 RPC Endpoints today",
      "$99 per month, with 5M Solana requests and 10 RPC Endpoints today",
      "$199 per month, with 10M Solana requests and 25 RPC Endpoints",
    ],
    answer: 0,
    explain:
      "Hobby is $49/mo with 1M requests, 3 RPC Endpoints, 2 team members, plus everything in free, with Discord support.",
  },
  {
    id: "i9",
    level: "intermediate",
    topic: "company-products",
    q: "What is the published monthly price of the Ironforge scale plan?",
    options: [
      "$249 per month, with 250M Solana requests and unlimited endpoints",
      "$149 per month, with 100M Solana requests and 25 RPC Endpoints today",
      "$499 per month, with 500M Solana requests and unlimited endpoints",
      "$799 per month, with 750M Solana requests and unlimited endpoints",
    ],
    answer: 0,
    explain:
      "Scale is $249/mo (the most popular plan) with 250M requests, unlimited RPC Endpoints, 10 team members, and Email support.",
  },
  {
    id: "i10",
    level: "intermediate",
    topic: "company-products",
    q: "What is the published monthly price of the Ironforge business plan?",
    options: [
      "$999 per month, with 750M Solana requests and full RPC Colocation",
      "$499 per month, with 350M Solana requests and full RPC Colocation",
      "$1,499 per month, with 1B Solana requests and full RPC Colocation",
      "$2,499 per month, with 2B Solana requests and full RPC Colocation",
    ],
    answer: 0,
    explain:
      "Business is $999/mo with 750M requests, RPC Colocation, 99.95% SLA, Slack/Telegram support, and onboarding support.",
  },
  {
    id: "i11",
    level: "intermediate",
    topic: "industry",
    q: "What is the unit of Solana transaction execution cost called?",
    options: [
      "A compute unit (CU), the Solana equivalent of EVM gas units",
      "A computation gas (CGAS), the Solana equivalent of L1 gas",
      "A transaction priority weight unit, the Solana load metric",
      "A Solana priority slot ticket, the on-chain bandwidth coin",
    ],
    answer: 0,
    explain:
      "Solana transactions are metered in compute units (CU). A single transaction can request up to 1.4M CU.",
  },
  {
    id: "i12",
    level: "intermediate",
    topic: "industry",
    q: "What does the Solana getRecentPrioritizationFees RPC method return?",
    options: [
      "Recent priority fee samples in micro-lamports per compute unit",
      "Recent vote transactions submitted by Solana validators per slot",
      "Recent staked-connections allocations across Helius and Triton",
      "Recent QUIC packet drops from a Solana validator TPU port today",
    ],
    answer: 0,
    explain:
      "getRecentPrioritizationFees returns recent priority fee observations in micro-lamports per CU, used to tune sendTransaction priority.",
  },

  // ───────── EXPERT (12) · 4 fun-facts, 4 products, 4 industry ─────────
  {
    id: "e1",
    level: "expert",
    topic: "company-fun-facts",
    q: "What was Italo Casas's notable open-source role before founding Ironforge?",
    options: [
      "He served as a member of the Node.js core technical committee team",
      "He served as a member of the Solana Labs core protocol engineer team",
      "He served as a member of the Anchor framework lead developer team",
      "He served as a member of the Firedancer client core protocol team",
    ],
    answer: 0,
    explain:
      "Italo Casas's X bio (italoacasas) and GitHub history list him as a Node.js core team member before he founded Ironforge in 2022.",
  },
  {
    id: "e2",
    level: "expert",
    topic: "company-fun-facts",
    q: "What new flagship product did Sanctum launch using the Ironforge team in 2025?",
    options: [
      "Sanctum Gateway, a Solana transaction aggregator launched in July 2025",
      "Sanctum Compass, a Solana liquid-staking aggregator launched in July 2025",
      "Sanctum Forge, a Solana validator client product launched in August 2025",
      "Sanctum Anvil, a Solana developer wallet product launched in August 2025",
    ],
    answer: 0,
    explain:
      "On July 22, 2025, Sanctum announced Sanctum Gateway, 'Solana's transaction aggregator,' built jointly with the recently acquired Ironforge team.",
  },
  {
    id: "e3",
    level: "expert",
    topic: "company-fun-facts",
    q: "What new business vertical did the Ironforge acquisition open up for Sanctum?",
    options: [
      "Transaction infrastructure, beyond Sanctum's original liquid-staking vertical",
      "Liquid restaking primitives, beyond Sanctum's original LST vertical of Solana",
      "Centralized exchange listings, beyond Sanctum's original LST vertical of Solana",
      "Validator hardware sales, beyond Sanctum's original LST vertical on Solana",
    ],
    answer: 0,
    explain:
      "Per Sanctum's blog and Blockworks, the Ironforge acquisition was Sanctum's first non-LST vertical, branded as 'transaction infrastructure'.",
  },
  {
    id: "e4",
    level: "expert",
    topic: "company-fun-facts",
    q: "Which six investors are named in Ironforge's 2023 pre-seed funding round?",
    options: [
      "Reciprocal, Hash3, 6th Man Ventures, Alchemy, Monoceros, and Portage Ventures",
      "Multicoin, Hash3, 6th Man Ventures, Alchemy, Monoceros, and Portage Ventures",
      "Paradigm, Hash3, 6th Man Ventures, Alchemy, Monoceros, and Portage Ventures",
      "a16z crypto, Hash3, 6th Man Ventures, Alchemy, Monoceros, and Portage Ventures",
    ],
    answer: 0,
    explain:
      "Per Ironforge's pre-seed blog: Reciprocal Ventures led, with Hash3, 6th Man Ventures, Alchemy, Monoceros Ventures, and Portage Ventures participating.",
  },
  {
    id: "e5",
    level: "expert",
    topic: "company-products",
    q: "What was the 'Sequential' RPC routing algorithm originally called by Ironforge?",
    options: [
      "Round Robin, renamed Sequential on the Ironforge changelog of February 5, 2024",
      "Failover Stack, renamed Sequential on the Ironforge changelog of January 5, 2024",
      "Race Mode, renamed Sequential on the Ironforge changelog of February 12, 2024",
      "Backup Loop, renamed Sequential on the Ironforge changelog of February 19, 2024",
    ],
    answer: 0,
    explain:
      "Per the Ironforge changelog of February 5, 2024, the previously released Round Robin routing algorithm was renamed 'Sequential' to reflect its actual behavior.",
  },
  {
    id: "e6",
    level: "expert",
    topic: "company-products",
    q: "What is the request consumption multiplier of Parallel RPC Routing on Ironforge?",
    options: [
      "3x, because Ironforge races three separate Solana RPC nodes simultaneously",
      "1x, because Ironforge only counts the first valid Solana RPC response per call",
      "5x, because Ironforge races five separate Solana RPC nodes simultaneously",
      "2x, because Ironforge races two RPC nodes plus a single Geyser feed today",
    ],
    answer: 0,
    explain:
      "Parallel RPC Routing fires the same request to 3 Solana RPCs at once, returning the first valid response and consuming 3x request volume.",
  },
  {
    id: "e7",
    level: "expert",
    topic: "company-products",
    q: "On which Ironforge plan tier is RPC Colocation included as a feature?",
    options: [
      "Only on business $999/mo, where dedicated Solana nodes are part of the plan",
      "Only on scale $249/mo, where dedicated Solana nodes are part of the plan",
      "On hobby $49/mo and above, where dedicated Solana nodes are a plan feature",
      "On every plan tier including the free $0/mo plan, as a standard plan feature",
    ],
    answer: 0,
    explain:
      "RPC Colocation, your dedicated Solana RPC nodes inside Ironforge's network, is included only on the business $999/mo plan tier.",
  },
  {
    id: "e8",
    level: "expert",
    topic: "company-products",
    q: "What is the unique observability metric Ironforge tracks every 10 seconds per RPC?",
    options: [
      "Slot drift, how many slots an RPC endpoint lags behind the network reference set",
      "Block density, how many transactions an RPC endpoint streamed back per slot today",
      "Vote share, what fraction of stake-weighted votes the RPC endpoint observed today",
      "Tip rate, the average Jito tip an RPC endpoint observed in the last 10 seconds today",
    ],
    answer: 0,
    explain:
      "Per Sanctum's RPC guide, Ironforge uniquely tracks slot drift per endpoint every 10 seconds against a reference set of network RPCs from New York.",
  },
  {
    id: "e9",
    level: "expert",
    topic: "industry",
    q: "What is the unit of a Solana priority fee in the priceComputeUnit field?",
    options: [
      "Micro-lamports per compute unit, set via the ComputeBudget instruction",
      "Lamports per second of slot time, paid to the leader validator pool",
      "Wei per gas unit, the same EVM unit used on Ethereum and Polygon today",
      "Gwei per CU, a Solana protocol unit used on QuickNode endpoints today",
    ],
    answer: 0,
    explain:
      "Priority fees are denominated in micro-lamports per compute unit. They are set via the ComputeBudgetProgram SetComputeUnitPrice instruction.",
  },
  {
    id: "e10",
    level: "expert",
    topic: "industry",
    q: "What are the three Solana commitment levels exposed on most JSON-RPC methods today?",
    options: [
      "processed, confirmed, and finalized, where finalized is rooted by supermajority",
      "queued, mined, and rooted, where rooted is the equivalent of an Ethereum depth",
      "pending, confirmed, and safe, where safe is the equivalent of an L2 challenge",
      "committed, settled, and final, where final maps to a Cosmos hub IBC packet receipt",
    ],
    answer: 0,
    explain:
      "Solana commitment levels are processed, confirmed, and finalized. Finalized means rooted by a supermajority of stake on the network.",
  },
  {
    id: "e11",
    level: "expert",
    topic: "industry",
    q: "What is Solana stake-weighted QoS designed to do for transaction routing today?",
    options: [
      "Give higher TPU bandwidth share to peers proportional to their staked SOL today",
      "Give higher RPC bandwidth share to Helius peers paying for staked-connections seats",
      "Give higher mempool priority to Jito-Solana bundles regardless of any staked SOL",
      "Give higher Yellowstone gRPC priority to QuickNode peers regardless of staked SOL",
    ],
    answer: 0,
    explain:
      "Stake-weighted QoS allocates TPU ingress bandwidth proportional to a peer's staked SOL, so well-staked nodes get more reliable TX landing.",
  },
  {
    id: "e12",
    level: "expert",
    topic: "industry",
    q: "How is getProgramAccounts pagination usually narrowed on Solana?",
    options: [
      "With memcmp filters and dataSize, plus an offset and base58 byte search",
      "With BigQuery offsets exposed via the Solana Beach explorer REST API",
      "With Yellowstone gRPC subscriptions paged across each leader stream",
      "With Hellomoon snapshot exports paged through Triton One archive nodes",
    ],
    answer: 0,
    explain:
      "getProgramAccounts is filtered with memcmp (offset + base58 bytes) and dataSize filters. It does not use Yellowstone or Hellomoon for pagination.",
  },
];

const TOPIC_LABEL: Record<string, string> = {
  "company-fun-facts": "Ironforge company fun facts",
  "company-products": "Ironforge product line and pricing",
  industry: "Solana protocol and RPC methods",
};

// ── Helpers ────────────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Fisher-Yates shuffle of question order, plus per-question position-shuffle
// of the correct answer to fight position bias.
function shuffleQuestions(questions: Question[]): Question[] {
  const ordered = [...questions];
  for (let i = ordered.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
  }
  return ordered.map((q) => {
    const correctText = q.options[q.answer];
    const wrongTexts = q.options
      .filter((_, i) => i !== q.answer)
      .sort(() => Math.random() - 0.5);
    const targetPos = Math.floor(Math.random() * 4);
    const newOptions = [...wrongTexts];
    newOptions.splice(targetPos, 0, correctText);
    return { ...q, options: newOptions, answer: targetPos };
  });
}

function App() {
  const [stage, setStage] = useState<"setup" | "run" | "done">("setup");
  const [qs, setQs] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, number>>({});
  const [toast, setToast] = useState(false);

  useEffect(() => {
    setQs(shuffleQuestions(BANK));
  }, []);

  const start = () => {
    setQs(shuffleQuestions(BANK));
    setIdx(0);
    setPicks({});
    setRevealed({});
    setStage("run");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const choose = (qid: string, ci: number) => {
    if (revealed[qid] !== undefined) return;
    setPicks((p) => ({ ...p, [qid]: ci }));
    setRevealed((r) => ({ ...r, [qid]: ci }));
  };

  const nextQ = () => {
    if (idx + 1 < qs.length) setIdx(idx + 1);
    else setStage("done");
  };

  const correctCount = useMemo(
    () => qs.reduce((acc, q) => acc + (picks[q.id] === q.answer ? 1 : 0), 0),
    [qs, picks]
  );

  const breakdown = useMemo(() => {
    const m = {
      beginner: { correct: 0, total: 0 },
      intermediate: { correct: 0, total: 0 },
      expert: { correct: 0, total: 0 },
    };
    for (const q of qs) {
      m[q.level].total++;
      if (picks[q.id] === q.answer) m[q.level].correct++;
    }
    return m;
  }, [qs, picks]);

  const topicBreakdown = useMemo(() => {
    const m: Record<string, { correct: number; total: number }> = {};
    for (const q of qs) {
      const t = q.topic;
      if (!m[t]) m[t] = { correct: 0, total: 0 };
      m[t].total++;
      if (picks[q.id] === q.answer) m[t].correct++;
    }
    return m;
  }, [qs, picks]);

  const summary = useMemo(() => {
    const lines: string[] = [];
    lines.push("Ironforge · Solana RPC Routing & DevOps Trivia");
    lines.push(`Score: ${correctCount} / ${qs.length}`);
    lines.push("");
    lines.push("Breakdown by difficulty:");
    lines.push(`  - Beginner: ${breakdown.beginner.correct}/${breakdown.beginner.total}`);
    lines.push(`  - Intermediate: ${breakdown.intermediate.correct}/${breakdown.intermediate.total}`);
    lines.push(`  - Expert: ${breakdown.expert.correct}/${breakdown.expert.total}`);
    lines.push("");
    lines.push("Topic breakdown:");
    Object.entries(topicBreakdown).forEach(([t, v]) => {
      lines.push(`  - ${TOPIC_LABEL[t] || t}: ${v.correct}/${v.total}`);
    });
    return lines.join("\n");
  }, [correctCount, qs.length, breakdown, topicBreakdown]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setToast(true);
      setTimeout(() => setToast(false), 1600);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = summary;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setToast(true);
      setTimeout(() => setToast(false), 1600);
    }
  };

  const restart = () => {
    setStage("setup");
    setIdx(0);
    setPicks({});
    setRevealed({});
    setQs(shuffleQuestions(BANK));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (stage === "setup") {
    return (
      <div className="wrap">
        <header className="brand-bar">
          <a
            href={BRAND.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-logo"
            aria-label={BRAND.company}
            dangerouslySetInnerHTML={{ __html: BRAND.logoSvg }}
          />
          <span className="brand-chip">Independent quiz</span>
        </header>
        <div className="eyebrow">Ironforge knowledge quiz · 36 questions</div>
        <h1>
          Solana RPC routing <span className="hl">trivia</span>
        </h1>
        <p className="lede">
          12 beginner, 12 intermediate, 12 expert questions covering Solana RPC routing strategies, observability, firewall posture, compute units, priority fees, and the Ironforge platform. Length parity validated. Plausible wrong answers.
        </p>

        <div className="card">
          <h2>What's inside</h2>
          <ul className="ticks">
            <li>36 questions total · 12 per difficulty tier</li>
            <li>4 choices each · correct answer position randomized per session</li>
            <li>Distractors use real Solana competitor and tooling names so guessing is harder</li>
            <li>No accounts, no tracking, runs locally in your browser</li>
          </ul>
          <div style={{ marginTop: 14 }}>
            <button className="btn" onClick={start}>
              Start the 36 question quiz
            </button>
          </div>
        </div>

        <div className="footer-note">
          Ironforge facts in this quiz come from public docs and the pricing page: plans free $0 (100k req) / hobby $49 (1M req) / scale $249 (250M req) / business $999 (750M req); flat $3 per million overage on paid plans; 2 / 3 / unlimited / unlimited RPC Endpoints; 1 / 2 / 10 / 20 team members; RPC Colocation and 99.95% SLA on business only; Solana-only platform integrating with Sanctum (Igneous Labs).
        </div>
        <footer className="attribution">{BRAND.attribution}</footer>
      </div>
    );
  }

  if (stage === "run") {
    const q = qs[idx];
    if (!q) return null;
    const chosen = picks[q.id];
    const reveal = revealed[q.id] !== undefined;
    return (
      <div className="wrap">
        <header className="brand-bar">
          <a
            href={BRAND.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-logo"
            aria-label={BRAND.company}
            dangerouslySetInnerHTML={{ __html: BRAND.logoSvg }}
          />
          <span className="brand-chip">Independent quiz</span>
        </header>
        <div className="progress">
          <div style={{ width: `${(idx / qs.length) * 100}%` }} />
        </div>
        <div className="eyebrow">
          Question {idx + 1} of {qs.length} · {TOPIC_LABEL[q.topic] || q.topic} · {q.level}
        </div>
        <div className="card qcard">
          <h2 style={{ fontSize: 18, lineHeight: 1.4, marginBottom: 14 }}>{q.q}</h2>
          {q.options.map((opt, i) => {
            let cls = "opt";
            if (reveal) {
              if (i === q.answer) cls += " correct";
              else if (i === chosen) cls += " wrong";
            } else if (i === chosen) cls += " picked";
            return (
              <button key={i} className={cls} onClick={() => choose(q.id, i)}>
                {String.fromCharCode(65 + i)}. {opt}
              </button>
            );
          })}
          {reveal && (
            <div className="explain">
              <strong>{chosen === q.answer ? "Correct." : "Not quite."}</strong> {q.explain}
            </div>
          )}
          {reveal && (
            <div style={{ marginTop: 14 }}>
              <button className="btn" onClick={nextQ}>
                {idx + 1 < qs.length ? "Next question" : "See results"}
              </button>
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn secondary" onClick={restart}>
            Restart
          </button>
        </div>
        <footer className="attribution">{BRAND.attribution}</footer>
      </div>
    );
  }

  // done
  const pct = qs.length ? Math.round((correctCount / qs.length) * 100) : 0;
  const headline =
    pct >= 90
      ? "Genuinely sharp on Solana RPC routing and Ironforge."
      : pct >= 70
      ? "Solid working understanding."
      : pct >= 50
      ? "Reasonable grasp. A few good rabbit holes ahead."
      : "Plenty of room to learn. Ironforge's docs are a good next stop.";

  return (
    <div className="wrap">
      <header className="brand-bar">
        <a
          href={BRAND.homepage}
          target="_blank"
          rel="noopener noreferrer"
          className="brand-logo"
          aria-label={BRAND.company}
          dangerouslySetInnerHTML={{ __html: BRAND.logoSvg }}
        />
        <span className="brand-chip">Independent quiz</span>
      </header>
      <div className="eyebrow">Results</div>
      <h1>
        {correctCount} / {qs.length} correct · {pct}%
      </h1>
      <p className="lede">{headline}</p>

      <div className="card">
        <h2>Breakdown by difficulty</h2>
        <div className="topic-row">
          <span style={{ color: "#cdd3df" }}>Beginner</span>
          <span className="num">
            {breakdown.beginner.correct}/{breakdown.beginner.total}
          </span>
        </div>
        <div className="topic-row">
          <span style={{ color: "#cdd3df" }}>Intermediate</span>
          <span className="num">
            {breakdown.intermediate.correct}/{breakdown.intermediate.total}
          </span>
        </div>
        <div className="topic-row">
          <span style={{ color: "#cdd3df" }}>Expert</span>
          <span className="num">
            {breakdown.expert.correct}/{breakdown.expert.total}
          </span>
        </div>
      </div>

      <div className="card">
        <h2>Topic breakdown</h2>
        {Object.entries(topicBreakdown).map(([t, v]) => (
          <div className="topic-row" key={t}>
            <span style={{ color: "#cdd3df" }}>{TOPIC_LABEL[t] || t}</span>
            <span className="num">
              {v.correct}/{v.total}
            </span>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>Where to go next</h2>
        <div style={{ color: "#cdd3df", fontSize: 14, lineHeight: 1.6 }}>
          Plan pricing, plan quotas, and the full Ironforge product reference live at{" "}
          <a
            href="https://www.ironforge.sanctum.so"
            target="_blank"
            rel="noopener noreferrer"
          >
            ironforge.sanctum.so
          </a>
          . Pricing details are at{" "}
          <a
            href="https://www.ironforge.sanctum.so/pricing"
            target="_blank"
            rel="noopener noreferrer"
          >
            ironforge.sanctum.so/pricing
          </a>
          .
        </div>
      </div>

      <div className="card">
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn" onClick={onCopy}>
            Copy results
          </button>
          <button className="btn secondary" onClick={restart}>
            Take the quiz again
          </button>
        </div>
      </div>

      <div className="footer-note">
        Ironforge facts in this quiz are sourced from public docs and the pricing page (free $0 / hobby $49 / scale $249 / business $999; plan request limits 100k / 1M / 250M / 750M; flat $3 per million overage; 2 / 3 / unlimited / unlimited RPC Endpoints; 1 / 2 / 10 / 20 team members; RPC Colocation and 99.95% SLA on business only). Distractors reference real Solana competitor and tooling names (Helius, QuickNode, Alchemy, Triton One, Syndica, Hellomoon, Shyft, Solscan, Solana Beach) and real Solana terms (Geyser, Yellowstone, Jito-Solana, Firedancer, Anchor) so guessing is genuinely harder.
      </div>

      <div className="pdf-footer print-only">
        An independent tool by Ryan Lacerda. Not affiliated with Ironforge. Visit ironforge at https://www.ironforge.sanctum.so.
      </div>

      <div className={"toast " + (toast ? "show" : "")}>Results copied to clipboard</div>
      <footer className="attribution">{BRAND.attribution}</footer>
    </div>
  );
}

export default App;
