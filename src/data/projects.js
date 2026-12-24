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
    id: "aml",
    title: "AML Transaction Monitoring",
    category: "Fintech",
    status: "Personal project",
    featured: true,
    summary:
      "A platform that scores accounts for risk and flags suspicious transactions, with an explanation for each result and a dashboard to investigate them.",
    flow: [
      ["Ingest", "Transactions arrive over a REST API"],
      ["Score", "Spring Boot scores risk by account"],
      ["Explain", "XGBoost finds anomalies, SHAP explains them"],
      ["Investigate", "React dashboard shows flagged accounts"],
    ],
    stack: ["Java", "Spring Boot", "Python", "FastAPI", "XGBoost", "SHAP", "PostgreSQL", "React"],
    details: [
      ["Services", "A Java Spring Boot service handles ingestion, account-level risk scoring and monitoring. The machine learning runs separately in Python and is called over REST."],
      ["Detection", "XGBoost looks for unusual patterns, including potential structuring, where a large sum is split into smaller transactions."],
      ["Explainability", "SHAP shows which factors drove each score, so an investigator can see why an account was flagged."],
    ],
  },
  {
    id: "inkedinsights",
    title: "InkedInsights",
    category: "Full stack",
    status: "Personal project",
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
    id: "todo",
    title: "ToDo App",
    category: "Full stack",
    status: "Personal project",
    summary: "A task manager with a React front end and a Go API that stores tasks in MongoDB.",
    flow: [["React client"], ["Gin REST API"], ["MongoDB"]],
    stack: ["Go", "Gin", "MongoDB", "React"],
    details: [
      ["API", "Four endpoints create, list, complete and delete tasks."],
      ["Completion", "Finishing a task records the time on the server, not in the browser."],
      ["Limits", "It runs locally and has no user accounts."],
    ],
    repo: github("Todo_react"),
  },
  {
    id: "url-shortener",
    title: "URL Shortener",
    category: "Backend",
    status: "Prototype",
    summary: "A small Go service that turns a long URL into a six-character key and redirects visitors to the original.",
    flow: [["Submit URL"], ["Create key"], ["Look up key"], ["302 redirect"]],
    stack: ["Go", "net/http", "HTML", "JavaScript"],
    details: [
      ["Built with", "Go’s standard library only, with one handler for the form, shortening and redirects."],
      ["Errors", "A missing URL returns 400, and an unknown key returns 404."],
      ["Limits", "Links are held in memory, so they are lost when the service restarts."],
    ],
    repo: github("urlShortener"),
  },
  {
    id: "chatwell",
    title: "ChatWell",
    category: "Conversational AI",
    status: "Personal project",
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
  {
    id: "messaging",
    title: "Support Messaging App",
    category: "Full stack",
    status: "Prototype",
    summary: "An agent portal where a support team reads customer messages and replies, with every open screen updating live.",
    flow: [["Agent replies"], ["Socket.IO server"], ["MongoDB"], ["All agents update"]],
    stack: ["Node.js", "Express", "Socket.IO", "MongoDB", "React"],
    details: [
      ["Live updates", "When one agent replies, the server saves it and sends the updated message to everyone connected."],
      ["Limits", "It runs locally and does not have agent sign-in."],
    ],
    repo: github("messaging-app"),
  },
  {
    id: "portfolio",
    title: "This portfolio",
    category: "Frontend",
    status: "Personal project",
    summary: "The site you are reading: a small React app with shared components and no UI framework.",
    flow: [["Content files"], ["Shared components"], ["Four pages"]],
    stack: ["React", "React Router", "CSS"],
    details: [
      ["Content", "Experience, skills and projects live in two data files, so every page shows the same facts."],
      ["Loading", "The PDF viewer loads only when someone opens the resume page."],
    ],
    repo: github("Neha_Portfolio"),
  },
];
