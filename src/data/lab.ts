export const LAB = {
  name: "ILRL",
  fullName: "Inference in Loops and Recurrence Learning Labs",
  email: "inba.research.ilrl.labs@gmail.com",
  url: "https://bruce12-glitch.github.io/ILRL.labs.ai/",
  about: "We explore the intersection of artificial intelligence, cognitive science, and philosophy of mind. Our research investigates how intelligent systems think, reason, and interact across minds and agents.",
};

export const PAPERS = [
  {
    id: "entroprefill",
    name: "EntroPrefill",
    title: "Rényi-Guided Context Pruning with Conditional Stability Guarantees for Retrieval-Augmented Generation",
    author: "Inbasekaran S",
    date: "October 2026",
    topic: "Context pruning",
    summary: "Pruning context during prefill, with explicit deletion constraints and conditional bounds on output stability.",
    arxiv: "https://arxiv.org/abs/2610.09757",
    pdf: "https://arxiv.org/pdf/2610.09757",
    code: "https://github.com/bruce12-glitch/Entro-Prefill",
  },
  {
    id: "page-entrokv",
    name: "Page-EntroKV",
    title: "Hardware-Aligned, Entropy-Weighted KV-Cache Eviction under Grouped-Query Attention",
    author: "Inbasekaran S",
    date: "October 2026",
    topic: "KV-cache memory",
    summary: "Selecting physical KV-cache pages under grouped-query attention, with entropy-weighted head pooling and exact memory budgets.",
    arxiv: "https://arxiv.org/abs/2610.03135",
    pdf: "https://arxiv.org/pdf/2610.03135",
    code: "https://github.com/bruce12-glitch/PageEntro-KV",
  },
] as const;

export const PEOPLE = [
  {
    name: "Inbasekaran S",
    role: "Founder & Researcher",
    focus: "Cognitive AI, multi-agent systems, and psychology of AI",
    education: "",
    educationSource: "",
    photo: "people/inba.jpg",
    links: [
      { label: "GitHub", href: "https://github.com/bruce12-glitch" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/inbasekaran-s-106a90383" },
    ],
  },
  {
    name: "Vinoth Nandakumar",
    role: "Research Mentor",
    focus: "Mathematics and machine learning",
    education: "PhD in Mathematics, MIT",
    educationSource: "https://dspace.mit.edu/entities/publication/3e87b7bb-0f9a-4278-90e7-24083a43b599",
    photo: "people/vinu.jpg",
    links: [
      { label: "Scholar", href: "https://scholar.google.com/citations?user=SKq_-mgAAAAJ&hl=en" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/vinoth-nandakumar-07456b149/" },
    ],
  },
] as const;

export const INTERESTS = [
  {
    id: "philosophy-cognitive-ai",
    title: "Philosophy of Mind and Cognitive AI",
    description: "Examining consciousness, intentionality, and mental representation to inform cognitive architectures in artificial intelligence.",
    keywords: "Cognition · Mind · Representation",
  },
  {
    id: "multi-agent-systems",
    title: "Multi-Agent Systems",
    description: "Studying coordination, communication, and emergent dynamics among interacting autonomous agents across shared environments.",
    keywords: "Coordination · Emergence · Agency",
  },
  {
    id: "psychology-of-ai",
    title: "Psychology of AI",
    description: "Investigating behavioral patterns, reasoning biases, perception, and internal decision processes in intelligent models.",
    keywords: "Behavior · Reasoning · Interpretability",
  },
] as const;

export const GOALS = [
  { title: "Model cognition and machine mind.", text: "Bridge philosophy of mind with cognitive AI architectures to study representation, reasoning, and machine cognition." },
  { title: "Study multi-agent interaction.", text: "Investigate coordination, communication, and emergent dynamics among interacting autonomous agents in shared environments." },
  { title: "Advance empirical AI psychology.", text: "Design reproducible behavioral evaluations and release open code and benchmarks to understand reasoning and decision processes in AI." },
] as const;
