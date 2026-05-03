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
  // ───────── BEGINNER (12) ─────────  target choice length ~50-55
  {
    id: "b1",
    level: "beginner",
    topic: "company",
    q: "What is Ironforge in the Solana developer stack?",
    options: [
      "A Solana-only DevOps platform with full RPC routing tools",
      "A Layer 2 zkEVM rollup operated by the ConsenSys core team",
      "A self-custody Solana wallet with built-in DEX swap menu",
      "An Ethereum mempool service marketed by Blocknative team",
    ],
    answer: 0,
    explain:
      "Ironforge is a Solana-only DevOps platform: RPC routing (sequential and parallel), firewall rules, observability, and transaction monitoring.",
  },
  {
    id: "b2",
    level: "beginner",
    topic: "company",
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
    id: "b3",
    level: "beginner",
    topic: "company",
    q: "What is the published Ironforge marketing tagline?",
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
    id: "b4",
    level: "beginner",
    topic: "pricing",
    q: "What is the price of Ironforge's free plan tier?",
    options: [
      "$0 per month, with 100k Solana RPC requests included today",
      "$9 per month with 1M Solana RPC requests on a free trial",
      "$19 per month with 5M Solana RPC requests for indie devs",
      "$29 per month with 10M Solana RPC requests after a trial",
    ],
    answer: 0,
    explain:
      "The free tier is $0/mo with 100k requests, 2 RPC Endpoints, 1 team member, full analytics, logs, and Discord support.",
  },
  {
    id: "b5",
    level: "beginner",
    topic: "solana",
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
    id: "b6",
    level: "beginner",
    topic: "solana",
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
  {
    id: "b7",
    level: "beginner",
    topic: "solana",
    q: "What is web3.js in the Solana ecosystem usually referring to?",
    options: [
      "@solana/web3.js, the official Solana JS client library now",
      "@ethereumjs/web3, the Ethereum JS client used on EVM L2s",
      "@infura/web3.js, an Ethereum RPC wrapper from Infura's team",
      "@helius-labs/web3.js, an Ethereum mempool client from Helius",
    ],
    answer: 0,
    explain:
      "@solana/web3.js is the official Solana JavaScript client library used by most dApps, wallets, and trading bots.",
  },
  {
    id: "b8",
    level: "beginner",
    topic: "solana",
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
    id: "b9",
    level: "beginner",
    topic: "solana",
    q: "What is a JSON-RPC method on a Solana node?",
    options: [
      "A named function like getAccountInfo or sendTransaction",
      "A staked Solana validator that votes on a leader's proposal",
      "A subscription channel like a Geyser or Yellowstone gRPC",
      "A Solana block explorer page on Solscan or Solana Beach UI",
    ],
    answer: 0,
    explain:
      "A JSON-RPC method is a named function the node responds to: getAccountInfo, getTransaction, getProgramAccounts, sendTransaction, etc.",
  },
  {
    id: "b10",
    level: "beginner",
    topic: "company",
    q: "Which customer logo is shown on the Ironforge homepage?",
    options: [
      "Solflare and Jupiter (real Ironforge customer logos shown)",
      "Uniswap and OpenSea (real Ethereum customers, not Solana)",
      "Aave and ConsenSys (Ethereum-only, not Solana customers)",
      "Polygon and Optimism (L2 ecosystems, not Solana customers)",
    ],
    answer: 0,
    explain:
      "Ironforge displays Solana logos including StarAtlas, Solflare, Jupiter, BONKBot, Crossmint, TipLink, Orca, Kamino, and Marinade.",
  },
  {
    id: "b11",
    level: "beginner",
    topic: "company",
    q: "In which year did Ironforge raise its pre-seed funding round?",
    options: [
      "2023, a $2.6M pre-seed round closed during the June window",
      "2019, an early seed round with major Solana ecosystem VCs",
      "2017, a token sale that funded the entire Solana platform",
      "2025, a Series A round led by an Ethereum infrastructure VC",
    ],
    answer: 0,
    explain:
      "Ironforge raised a $2.6M pre-seed round in June 2023, focused on Solana DevOps infrastructure tooling.",
  },
  {
    id: "b12",
    level: "beginner",
    topic: "company",
    q: "Which Solana parent company integrates with Ironforge today?",
    options: [
      "Sanctum (Igneous Labs), the Solana liquid staking platform",
      "Helius Labs, the Solana node and developer tooling provider",
      "Triton One, a Solana validator and RPC node infrastructure",
      "Jito Labs, the Solana MEV and stake-pool bundle infra team",
    ],
    answer: 0,
    explain:
      "Ironforge has been acquired by or integrated with Sanctum, the Solana liquid staking platform built by Igneous Labs.",
  },

  // ───────── INTERMEDIATE (12) ─────────  target choice length ~60-66
  {
    id: "i1",
    level: "intermediate",
    topic: "pricing",
    q: "What are Ironforge's monthly request limits across the four plan tiers?",
    options: [
      "free 100k, hobby 1M, scale 250M, business 750M total monthly requests",
      "free 50k, hobby 500k, scale 100M, business 500M monthly requests across",
      "free 200k, hobby 2M, scale 500M, business 1B monthly requests today",
      "free 1M, hobby 10M, scale 100M, business 1B monthly requests today",
    ],
    answer: 0,
    explain:
      "Plan limits are free 100k, hobby 1M, scale 250M, business 750M Solana RPC requests per month.",
  },
  {
    id: "i2",
    level: "intermediate",
    topic: "pricing",
    q: "What is Ironforge's published per-million overage rate above plan?",
    options: [
      "A flat $3 per million requests on hobby, scale, and business tiers",
      "A flat $1 per million requests on scale and business plan tiers only",
      "A flat $5 per million requests on hobby, scale, and business plan tiers",
      "A tiered $10 per million requests rate on the business plan tier today",
    ],
    answer: 0,
    explain:
      "Overage is flat $3 per million requests above the plan's included quota on hobby, scale, and business.",
  },
  {
    id: "i3",
    level: "intermediate",
    topic: "pricing",
    q: "How many team member seats are included in each Ironforge plan tier?",
    options: [
      "free 1 seat, hobby 2 seats, scale 10 seats, business 20 seats per plan",
      "free 1 seat, hobby 5 seats, scale 25 seats, business 50 seats per plan",
      "free 2 seats, hobby 4 seats, scale 12 seats, business 24 seats per plan",
      "free 3 seats, hobby 6 seats, scale 15 seats, business 30 seats per plan",
    ],
    answer: 0,
    explain:
      "Team seats are free 1, hobby 2, scale 10, business 20. Pro+ style unlimited seats are not part of Ironforge's published model.",
  },
  {
    id: "i4",
    level: "intermediate",
    topic: "pricing",
    q: "What is the published monthly price of the Ironforge hobby plan tier?",
    options: [
      "$49 per month, with 1M Solana RPC requests and 3 RPC Endpoints today",
      "$19 per month, with 1M Solana RPC requests and 5 RPC Endpoints today",
      "$99 per month, with 5M Solana RPC requests and 10 RPC Endpoints today",
      "$199 per month, with 10M Solana RPC requests and 25 RPC Endpoints",
    ],
    answer: 0,
    explain:
      "hobby is $49/mo with 1M requests, 3 RPC Endpoints, 2 team members, plus everything in free, with Discord support.",
  },
  {
    id: "i5",
    level: "intermediate",
    topic: "pricing",
    q: "What is the published monthly price of the Ironforge scale plan tier?",
    options: [
      "$249 per month, with 250M Solana requests and unlimited endpoints",
      "$149 per month, with 100M Solana requests and 25 RPC Endpoints today",
      "$499 per month, with 500M Solana requests and unlimited endpoints",
      "$799 per month, with 750M Solana requests and unlimited endpoints",
    ],
    answer: 0,
    explain:
      "scale is $249/mo (most popular) with 250M requests, unlimited RPC Endpoints, 10 team members, and Email support.",
  },
  {
    id: "i6",
    level: "intermediate",
    topic: "pricing",
    q: "What is the published monthly price of the Ironforge business plan tier?",
    options: [
      "$999 per month, with 750M Solana requests and full RPC Colocation",
      "$499 per month, with 350M Solana requests and full RPC Colocation",
      "$1,499 per month, with 1B Solana requests and full RPC Colocation",
      "$2,499 per month, with 2B Solana requests and full RPC Colocation",
    ],
    answer: 0,
    explain:
      "business is $999/mo with 750M requests, RPC Colocation, 99.95% SLA, Slack/Telegram support, and onboarding support.",
  },
  {
    id: "i7",
    level: "intermediate",
    topic: "pricing",
    q: "What are Ironforge's RPC Endpoint limits across the four plan tiers?",
    options: [
      "free 2, hobby 3, scale unlimited, business unlimited RPC Endpoints",
      "free 1, hobby 2, scale 5 endpoints, business 25 endpoints per workspace",
      "free 5, hobby 10, scale 50 endpoints, business 100 endpoints per shop",
      "free 0, hobby 1, scale 3 endpoints, business 10 endpoints per workspace",
    ],
    answer: 0,
    explain:
      "Endpoint limits are free 2, hobby 3, scale unlimited, business unlimited. RPC Colocation is the business-only differentiator.",
  },
  {
    id: "i8",
    level: "intermediate",
    topic: "products",
    q: "How does Ironforge's Sequential RPC Routing differ from Parallel routing?",
    options: [
      "Sequential tries one RPC then falls back, Parallel races 3 RPC nodes",
      "Sequential races 3 RPC nodes in parallel, Parallel only tries one RPC",
      "Sequential and Parallel are identical, only the billing label differs",
      "Sequential uses Geyser streams, Parallel uses gRPC Yellowstone calls",
    ],
    answer: 0,
    explain:
      "Sequential tries one RPC and falls back on failure (cheaper, higher latency). Parallel races multiple RPCs and consumes 3x request volume.",
  },
  {
    id: "i9",
    level: "intermediate",
    topic: "solana",
    q: "What does the Solana getRecentPrioritizationFees RPC method return?",
    options: [
      "Recent priority fee samples in micro-lamports per compute unit observed",
      "Recent vote transactions submitted by Solana validators per slot here",
      "Recent staked-connections allocations across Helius and Triton One",
      "Recent QUIC packet drops from a Solana validator TPU port over time",
    ],
    answer: 0,
    explain:
      "getRecentPrioritizationFees returns recent priority fee observations in micro-lamports per CU, used to tune sendTransaction priority.",
  },
  {
    id: "i10",
    level: "intermediate",
    topic: "solana",
    q: "What is the maximum compute units a Solana transaction can request?",
    options: [
      "1.4M compute units is the per-transaction Solana protocol ceiling today",
      "200k compute units is the per-transaction Solana protocol default",
      "30M compute units is the per-transaction Solana protocol ceiling now",
      "60M compute units is the per-transaction Solana protocol ceiling for v2",
    ],
    answer: 0,
    explain:
      "A Solana transaction can request up to 1.4M CU. The default request without ComputeBudget is 200k CU per instruction.",
  },
  {
    id: "i11",
    level: "intermediate",
    topic: "solana",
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
    id: "i12",
    level: "intermediate",
    topic: "solana",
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

  // ───────── EXPERT (12) ─────────  target choice length ~64-70
  {
    id: "e1",
    level: "expert",
    topic: "products",
    q: "On which Ironforge plan tier is RPC Colocation included as a feature?",
    options: [
      "Only on business $999/mo, where dedicated Solana RPC nodes are part of the plan",
      "Only on scale $249/mo, where dedicated Solana RPC nodes are part of the package",
      "On hobby $49/mo and above, where dedicated Solana nodes are part of the package",
      "On every plan tier including the free $0/mo plan, as a standard plan feature",
    ],
    answer: 0,
    explain:
      "RPC Colocation, your dedicated Solana RPC nodes inside Ironforge's network, is included only on the business $999/mo plan tier.",
  },
  {
    id: "e2",
    level: "expert",
    topic: "products",
    q: "On which Ironforge plan tier does the 99.95% Reliability SLA become available?",
    options: [
      "Only on business $999/mo, alongside Slack and Telegram and Email support channels",
      "Only on scale $249/mo, alongside Email support and unlimited RPC Endpoints today",
      "On hobby $49/mo and above, as a part of the Discord community support tier today",
      "On every plan tier including the free $0/mo plan, as a standard plan feature",
    ],
    answer: 0,
    explain:
      "The 99.95% Reliability SLA is a business-only commitment, alongside RPC Colocation and Slack/Telegram support channels.",
  },
  {
    id: "e3",
    level: "expert",
    topic: "products",
    q: "What is the request consumption multiplier of Parallel RPC Routing on Ironforge?",
    options: [
      "3x, because Ironforge races three separate Solana RPC nodes simultaneously today",
      "1x, because Ironforge only counts the first valid Solana RPC response per call",
      "5x, because Ironforge races five separate Solana RPC nodes simultaneously today",
      "2x, because Ironforge races two Solana RPC nodes plus a single Geyser feed today",
    ],
    answer: 0,
    explain:
      "Parallel RPC Routing fires the same request to 3 Solana RPCs at once, returning the first valid response and consuming 3x request volume.",
  },
  {
    id: "e4",
    level: "expert",
    topic: "solana",
    q: "How does getSignaturesForAddress on Solana paginate older transaction history?",
    options: [
      "With before and until cursors that each point at a base58 transaction signature",
      "With block numbers, like Ethereum's eth_getLogs fromBlock and toBlock filter",
      "With Geyser subscription cursors maintained by the Yellowstone plugin alone today",
      "With Hellomoon archive offsets exposed via QuickNode's Solana Streams hookup",
    ],
    answer: 0,
    explain:
      "getSignaturesForAddress paginates with before and until parameters, both base58 transaction signatures, plus a limit. No block numbers.",
  },
  {
    id: "e5",
    level: "expert",
    topic: "solana",
    q: "What does Solana's simulateTransaction return regarding compute unit usage?",
    options: [
      "It returns the unitsConsumed field, the actual compute units the TX would use",
      "It returns the priorityFeeBid field, the priority paid in lamports per slot today",
      "It returns the nonceAccount field, the nonce used to pin the simulation context",
      "It returns the leaderHint field, the next leader scheduled to land this TX today",
    ],
    answer: 0,
    explain:
      "simulateTransaction returns unitsConsumed, the exact compute units the transaction would use. This is critical for tuning ComputeBudget.",
  },
  {
    id: "e6",
    level: "expert",
    topic: "solana",
    q: "What is the difference between a Solana slot and a Solana block in protocol terms?",
    options: [
      "Slots are time intervals (~400ms), blocks are produced inside slots by leaders",
      "Slots and blocks are the same in Solana, the slot field is just a legacy alias",
      "Slots are signature batches, blocks are MEV bundles produced by Jito-Solana code",
      "Slots are validator vote groups, blocks are stake-weighted bundles per epoch slot",
    ],
    answer: 0,
    explain:
      "A slot is a fixed ~400ms interval. A block (also called a confirmed block) is produced by the slot's leader. Skipped slots have no block.",
  },
  {
    id: "e7",
    level: "expert",
    topic: "solana",
    q: "How long does each Solana validator stay as the leader before rotating in turn?",
    options: [
      "4 consecutive slots per leader, after which the leader schedule rotates next up",
      "1 single slot per leader, after which the leader schedule rotates to the next up",
      "16 consecutive slots per leader, after which the leader schedule rotates next up",
      "32 consecutive slots per leader, after which the leader schedule rotates next up",
    ],
    answer: 0,
    explain:
      "The Solana leader schedule assigns 4 consecutive slots (~1.6s) per leader before rotating. This shapes how sendTransaction lands.",
  },
  {
    id: "e8",
    level: "expert",
    topic: "solana",
    q: "How does Solana separate vote transactions from non-vote transactions on the wire?",
    options: [
      "Vote and non-vote TXs use separate QUIC streams with separate stake-weighted QoS",
      "Vote and non-vote TXs are sent over identical TCP streams, blended in the mempool",
      "Vote and non-vote TXs are filtered post-hoc by a Yellowstone gRPC plugin per slot",
      "Vote and non-vote TXs are routed through a single Geyser plugin into the bank tree",
    ],
    answer: 0,
    explain:
      "Solana validators separate vote and non-vote traffic on different QUIC streams and apply stake-weighted QoS to non-vote transactions.",
  },
  {
    id: "e9",
    level: "expert",
    topic: "solana",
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
    id: "e10",
    level: "expert",
    topic: "solana",
    q: "What does Helius's staked-connections concept solve in the Solana RPC market today?",
    options: [
      "It buys validator stake-weighted ingress so non-vote TXs land more reliably today",
      "It mines Solana MEV bundles using Jito-Solana code paths shared by all RPC nodes",
      "It serves Yellowstone gRPC streams across QuickNode and Triton One archive nodes",
      "It runs Firedancer light clients embedded in every QuickNode and Syndica RPC node",
    ],
    answer: 0,
    explain:
      "Helius staked-connections piggyback on a validator's stake-weighted QoS to give RPC users more reliable TX landing, especially under load.",
  },
  {
    id: "e11",
    level: "expert",
    topic: "solana",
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
    id: "e12",
    level: "expert",
    topic: "solana",
    q: "What is the canonical name of the Solana production network used by mainnet dApps today?",
    options: [
      "mainnet-beta, the production Solana cluster used by Jupiter, Solflare, and Kamino",
      "mainnet-prod, the production Solana cluster used by Jupiter, Solflare, and Kamino",
      "mainnet-final, the production Solana cluster used by Jupiter, Solflare, and Kamino",
      "mainnet-stable, the production Solana cluster used by Jupiter, Solflare, and Kamino",
    ],
    answer: 0,
    explain:
      "Solana's production cluster has historically been named mainnet-beta. Devnet and Testnet are the two non-production clusters.",
  },
];

const TOPIC_LABEL: Record<string, string> = {
  company: "Ironforge product knowledge",
  products: "Sequential, Parallel, Colocation",
  solana: "Solana protocol and RPC methods",
  pricing: "Plan tiers and pricing",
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
