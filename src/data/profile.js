export const profile = {
  name: "Neha Bajjuri",
  location: "Hyderabad, India",
  headline: "Building reliable backend and financial systems.",
  intro:
    "I’m a backend engineer at Bank of America, where I build internal tools and automation for electronic trading systems, from workload configuration to calculating end-to-end latency from FIX messages. Before that, I interned at PayPal and built a Go microservice that automated release promotion for around 550 C++ applications.",
  email: "nehabajjuri244@gmail.com",
  links: {
    github: "https://github.com/NehaBajjuri",
    linkedin: "https://www.linkedin.com/in/neha-bajjuri-473253227/",
    twitter: "https://twitter.com/BajjuriNeha",
    blog: "https://blogbyneha.hashnode.dev/",
  },
};

// `highlights` appear on the home page, `points` on the About page.
export const experience = [
  {
    company: "Bank of America",
    role: "Software Engineer 1B",
    dates: "Aug 2025 – present",
    area: "Performance engineering, Global Markets electronic trading",
    figure: { value: "200–600+", label: "trades per second in each test session" },
    summary:
      "I design and run load tests for electronic trading applications, build the automation behind them, and trace latency through FIX message flows.",
    points: [
      "Design and run JMeter workloads of 200–600+ trades per second per session to measure latency, throughput, scalability and resiliency.",
      "Build and maintain test automation in Java, Groovy and Scala that models complex trading scenarios.",
      "Developed internal tools for workload configuration, multi-host disk-capacity monitoring, incident investigation, and calculating end-to-end latency from FIX messages.",
      "Analyze bottlenecks in FIX-based trading workflows by correlating message-level latency, throughput and system behavior.",
    ],
    stack: ["Java", "Scala", "Groovy", "Python", "Go", "JMeter", "LoadRunner", "FIX", "Linux"],
  },
  {
    company: "PayPal",
    role: "Software Engineer Intern",
    dates: "Apr 2024 – Jun 2024",
    area: "Release engineering",
    figure: { value: "~550", label: "C++ applications covered by the promotion service" },
    summary:
      "I built a Go service that promotes C++ RPM packages from staging to production, replacing a manual, one-by-one process with a single pipeline run.",
    points: [
      "Designed and developed a Go microservice that automates the promotion of C++ RPM packages.",
      "Integrated it with Jenkins, Argo and JFrog Artifactory, so one pipeline trigger runs the whole promotion.",
      "Automated package copying and validation between staging and production repositories, replacing manual, one-by-one promotion.",
      "The service covered around 550 legacy C++ applications across PayPal’s infrastructure.",
    ],
    stack: ["Go", "Argo", "JFrog Artifactory", "Jenkins", "Docker", "Postman"],
  },
];

export const education = {
  school: "G. Narayanamma Institute of Technology and Science",
  place: "Hyderabad, India",
  degree: "BTech, Computer Science and Engineering",
  dates: "2021 – 2025",
  grade: "CGPA 8.67",
};

export const interests = "Playing the ukulele, photography and travelling.";

export const skills = [
  {
    group: "Languages",
    items: ["Go", "Java", "Python", "JavaScript", "Scala", "Groovy", "C++"],
  },
  {
    group: "Backend and APIs",
    items: ["REST APIs", "WebSockets", "Spring Boot", "FastAPI", "Gin", "Express"],
  },
  {
    group: "Performance and trading",
    items: ["FIX protocol", "JMeter", "LoadRunner", "Workload modelling", "Latency analysis"],
  },
  {
    group: "Data and infrastructure",
    items: ["PostgreSQL", "MongoDB", "Kafka", "Redis", "Docker", "Jenkins", "Argo", "JFrog Artifactory", "Linux", "Git"],
  },
  {
    group: "Frontend",
    items: ["React", "HTML", "CSS"],
  },
];
