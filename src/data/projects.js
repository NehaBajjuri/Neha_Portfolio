import chatwell from "../Assets/Projects/chatwell.png";

const github = (repo) => `https://github.com/NehaBajjuri/${repo}`;

// Every statement here comes from the project's own code or from the resume.
// `flow` is drawn as a diagram, in order.
export const projects = [
  {
    id: "gotrade",
    title: "GoTrade",
    category: "Trading systems",
    status: "Personal project",
    featured: true,
    visual: "match",
    summary:
      "A simulated electronic trading platform built around a Go matching engine. It checks each order for risk, matches it by price and then time, and streams the results live.",
    stack: ["Go", "Kafka", "PostgreSQL", "Redis", "WebSockets", "React", "Docker", "Prometheus"],
    details: [
      ["Matching", "Limit and market orders fill at the best price, with partial fills. Orders at the same price fill in arrival order. Each symbol has its own engine and lock, so symbols match in parallel."],
      ["Risk checks", "Before matching, every order is checked against limits on size, value, position and open orders, and against a price band. A kill switch stops trading."],
      ["Data flow", "Kafka carries order, trade and market-data events, and a consumer writes orders and trades to PostgreSQL. Redis holds positions, book snapshots and keys that catch duplicate orders."],
      ["Recovery", "After a restart, the server works through any waiting Kafka events, then rebuilds the order books and positions from PostgreSQL."],
      ["Tested with real data", "In a replay of 20,000 historical BTCUSDT trades from Binance, every fill matched the original price and size."],
      ["Limits", "It is a simulation and has never handled live orders or real money."],
    ],
    repo: github("GoTrade"),
  },
  {
    id: "inkedinsights",
    title: "InkedInsights",
    category: "Full stack",
    status: "College project",
    year: "2023–2024",
    featured: true,
    summary:
      "A blogging platform with accounts, drafts, comments and likes, plus an AI assistant that helps writers draft and answers readers’ questions about a post.",
    flow: [["React client"], ["Express API"], ["MongoDB and Claude API"]],
    stack: ["React", "Node.js", "Express", "MongoDB", "Claude API"],
    details: [
      ["Access", "Sign-in uses JSON Web Tokens. Drafts are visible only to their author, and only the author can edit or delete a post."],
      ["Likes", "Each like is a single atomic database update, so the count stays right even when clicks arrive together."],
      ["AI features", "Summaries are saved until the post changes, and AI requests have their own rate limit to control cost."],
    ],
    repo: github("InkedInsights-React"),
  },
  {
    id: "decentralised-storage",
    title: "Decentralised Cloud Storage",
    category: "Blockchain / Web3",
    status: "College project",
    year: "2025",
    summary:
      "A file storage app that uses an Ethereum wallet as the login and stores files on IPFS, so every upload gets a permanent content address that anyone can fetch.",
    flow: [["Connect wallet"], ["Hash file"], ["Pin to IPFS"], ["Fetch by CID"]],
    stack: ["React", "ethers.js", "IPFS", "Pinata", "Web Crypto API", "Jest"],
    details: [
      ["Identity", "There are no accounts or passwords. The connected Ethereum wallet is the identity, and the app follows account and network changes as they happen."],
      ["Uploads", "Each file is hashed with SHA-256 in the browser, so a file already in the library is skipped. Uploads show progress and can be cancelled."],
      ["Storage", "Files are pinned on IPFS through Pinata with a CIDv1 content identifier. Because the CID is the hash of the file, the content can’t change without the CID changing."],
      ["Library", "Each wallet has its own file list with search and sorting, which can be exported and imported as JSON to move it between devices."],
      ["Limits", "Nothing is written on chain yet, and files on IPFS are public. Client-side encryption and an on-chain file registry are planned."],
    ],
    repo: "https://github.com/NehaBajjuri/Decentralized_Storage/tree/feature/ipfs-storage-app",
  },
  {
    id: "chatwell",
    title: "ChatWell",
    category: "Conversational AI",
    status: "College project",
    year: "2022",
    summary: "A mental wellness chatbot that recognizes what someone is describing, such as stress, grief or poor sleep, and replies with supportive guidance.",
    image: { src: chatwell, alt: "ChatWell home page with the heading Your Mental Wellness Companion and a Start Chatting button", width: 1200, height: 543 },
    stack: ["Python", "Rasa", "HTML", "CSS", "JavaScript"],
    details: [
      ["Understanding", "A Rasa model sorts each message into one of 33 intents, such as anxiety, loneliness or exams."],
      ["Replies", "Responses are written in advance for each topic, so the bot never improvises on sensitive subjects."],
      ["Limits", "It offers general support only and is not a substitute for professional care."],
    ],
    repo: github("chatwell"),
  },
];
