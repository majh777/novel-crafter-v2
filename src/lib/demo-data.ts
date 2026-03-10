// Demo data for the Novel Crafter app

export type NovelStatus = "drafting" | "generating" | "reviewing" | "published" | "archived";
export type PipelineStage = "concept" | "outline" | "worldbuilding" | "characters" | "chapters" | "prose" | "editing" | "review" | "cover" | "export";

export interface Novel {
  id: string;
  title: string;
  subtitle?: string;
  genre: string;
  status: NovelStatus;
  progress: number;
  wordCount: number;
  targetWords: number;
  chapters: number;
  targetChapters: number;
  qualityScore: number;
  coverColor: string;
  createdAt: string;
  updatedAt: string;
  pipelinePreset: string;
  modelRouting: {
    planning: string;
    prose: string;
    review: string;
  };
  stages: StageInfo[];
}

export interface StageInfo {
  name: PipelineStage;
  label: string;
  status: "completed" | "active" | "pending" | "failed";
  progress: number;
  duration?: string;
  tokensUsed?: number;
  cost?: number;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  wordCount: number;
  targetWords: number;
  status: "draft" | "generated" | "edited" | "final";
  scenes: Scene[];
  qualityScore: number;
}

export interface Scene {
  id: string;
  number: number;
  title: string;
  summary: string;
  wordCount: number;
  pov: string;
  location: string;
  mood: string;
  status: "outline" | "draft" | "polished";
}

export interface CoverOption {
  id: string;
  style: string;
  prompt: string;
  gradient: string;
  rating: number;
  selected: boolean;
}

export interface AnalyticsData {
  month: string;
  wordsGenerated: number;
  novelsCompleted: number;
  tokensUsed: number;
  cost: number;
}

const stages = (activeIndex: number, failedIndex?: number): StageInfo[] => {
  const allStages: { name: PipelineStage; label: string }[] = [
    { name: "concept", label: "Concept Development" },
    { name: "outline", label: "Story Outline" },
    { name: "worldbuilding", label: "World Building" },
    { name: "characters", label: "Character Profiles" },
    { name: "chapters", label: "Chapter Blueprint" },
    { name: "prose", label: "Prose Generation" },
    { name: "editing", label: "AI Editing Pass" },
    { name: "review", label: "Quality Review" },
    { name: "cover", label: "Cover Generation" },
    { name: "export", label: "Export & Package" },
  ];

  return allStages.map((s, i) => ({
    ...s,
    status: i === failedIndex ? "failed" as const : i < activeIndex ? "completed" as const : i === activeIndex ? "active" as const : "pending" as const,
    progress: i < activeIndex ? 100 : i === activeIndex ? 67 : 0,
    duration: i < activeIndex ? `${Math.floor(Math.random() * 30 + 5)}m` : i === activeIndex ? "running..." : undefined,
    tokensUsed: i <= activeIndex ? Math.floor(Math.random() * 50000 + 10000) : 0,
    cost: i <= activeIndex ? parseFloat((Math.random() * 2 + 0.1).toFixed(2)) : 0,
  }));
};

export const novels: Novel[] = [
  {
    id: "1",
    title: "The Quantum Garden",
    subtitle: "A Novel of Parallel Worlds",
    genre: "Science Fiction",
    status: "generating",
    progress: 67,
    wordCount: 54200,
    targetWords: 80000,
    chapters: 18,
    targetChapters: 28,
    qualityScore: 87,
    coverColor: "from-violet-600/20 to-blue-600/20",
    createdAt: "2026-02-15",
    updatedAt: "2026-03-10",
    pipelinePreset: "Deep Literary",
    modelRouting: { planning: "Claude Opus", prose: "DeepSeek R1", review: "GPT-4o" },
    stages: stages(5),
  },
  {
    id: "2",
    title: "Echoes of Ashenvale",
    subtitle: "The Thornwood Chronicles Book I",
    genre: "Fantasy",
    status: "reviewing",
    progress: 92,
    wordCount: 98400,
    targetWords: 105000,
    chapters: 32,
    targetChapters: 35,
    qualityScore: 94,
    coverColor: "from-emerald-600/20 to-teal-600/20",
    createdAt: "2026-01-05",
    updatedAt: "2026-03-09",
    pipelinePreset: "Epic Fantasy",
    modelRouting: { planning: "Claude Opus", prose: "Claude Sonnet", review: "Claude Opus" },
    stages: stages(7),
  },
  {
    id: "3",
    title: "Midnight Cipher",
    genre: "Thriller",
    status: "drafting",
    progress: 23,
    wordCount: 18500,
    targetWords: 75000,
    chapters: 6,
    targetChapters: 24,
    qualityScore: 72,
    coverColor: "from-red-600/20 to-orange-600/20",
    createdAt: "2026-03-01",
    updatedAt: "2026-03-10",
    pipelinePreset: "Fast Draft",
    modelRouting: { planning: "GPT-4o", prose: "DeepSeek R1", review: "Claude Sonnet" },
    stages: stages(2),
  },
  {
    id: "4",
    title: "The Last Cartographer",
    subtitle: "Mapping the Unmappable",
    genre: "Literary Fiction",
    status: "published",
    progress: 100,
    wordCount: 72000,
    targetWords: 72000,
    chapters: 22,
    targetChapters: 22,
    qualityScore: 96,
    coverColor: "from-amber-600/20 to-yellow-600/20",
    createdAt: "2025-11-20",
    updatedAt: "2026-02-28",
    pipelinePreset: "Deep Literary",
    modelRouting: { planning: "Claude Opus", prose: "Claude Opus", review: "GPT-4o" },
    stages: stages(10),
  },
  {
    id: "5",
    title: "Neon Requiem",
    genre: "Cyberpunk",
    status: "generating",
    progress: 45,
    wordCount: 34000,
    targetWords: 70000,
    chapters: 12,
    targetChapters: 26,
    qualityScore: 81,
    coverColor: "from-cyan-600/20 to-purple-600/20",
    createdAt: "2026-02-20",
    updatedAt: "2026-03-10",
    pipelinePreset: "Cinematic",
    modelRouting: { planning: "Claude Opus", prose: "DeepSeek R1", review: "Claude Sonnet" },
    stages: stages(4, undefined),
  },
  {
    id: "6",
    title: "Whispers in the Loam",
    genre: "Gothic Horror",
    status: "archived",
    progress: 100,
    wordCount: 62000,
    targetWords: 65000,
    chapters: 20,
    targetChapters: 20,
    qualityScore: 88,
    coverColor: "from-gray-600/20 to-zinc-600/20",
    createdAt: "2025-09-10",
    updatedAt: "2025-12-15",
    pipelinePreset: "Atmospheric",
    modelRouting: { planning: "Claude Sonnet", prose: "DeepSeek R1", review: "GPT-4o" },
    stages: stages(10),
  },
];

export const chapters: Chapter[] = Array.from({ length: 28 }, (_, i) => ({
  id: `ch-${i + 1}`,
  number: i + 1,
  title: [
    "The Garden Gate", "Quantum Seeds", "Parallel Roots", "The Branching Path",
    "Entangled Vines", "Probability Blooms", "The Observer's Walk", "Collapsed Petals",
    "Superposition Garden", "The Measurement", "Decoherence", "Hidden Variables",
    "The Many Worlds", "Tunneling Through", "Wave Function", "The Uncertainty",
    "Quantum Leap", "Schrödinger's Rose", "Bell's Theorem Garden", "The Entanglement",
    "Interference Pattern", "The Copenhagen Interpretation", "Pilot Wave",
    "The Double Slit", "Quantum Eraser", "The Observer Effect",
    "Collapse", "The Garden Eternal"
  ][i],
  wordCount: i < 18 ? Math.floor(Math.random() * 1500 + 2000) : 0,
  targetWords: 3000,
  status: i < 12 ? "final" : i < 16 ? "edited" : i < 18 ? "generated" : "draft",
  qualityScore: i < 18 ? Math.floor(Math.random() * 20 + 78) : 0,
  scenes: Array.from({ length: Math.floor(Math.random() * 3 + 2) }, (_, j) => ({
    id: `sc-${i + 1}-${j + 1}`,
    number: j + 1,
    title: `Scene ${j + 1}`,
    summary: [
      "Elena discovers the quantum fluctuations in her grandmother's garden.",
      "A tense confrontation reveals the true nature of the parallel worlds.",
      "The protagonist navigates through a collapsed reality.",
      "Two timelines converge at the old greenhouse.",
      "A quiet moment of reflection by the withering rosebush.",
    ][j % 5],
    wordCount: Math.floor(Math.random() * 800 + 500),
    pov: ["Elena", "Marcus", "Dr. Voss", "Elena"][j % 4],
    location: ["The Garden", "The Lab", "The Greenhouse", "Elena's Study", "The Town Square"][j % 5],
    mood: ["mysterious", "tense", "contemplative", "urgent", "melancholic"][j % 5],
    status: i < 16 ? "polished" as const : i < 18 ? "draft" as const : "outline" as const,
  })),
}));

export const coverOptions: CoverOption[] = [
  { id: "c1", style: "Minimalist", prompt: "Ethereal quantum garden, geometric lines, deep purple void", gradient: "from-violet-900 via-indigo-800 to-slate-900", rating: 4.5, selected: true },
  { id: "c2", style: "Illustrated", prompt: "Watercolor garden merging with quantum particle trails", gradient: "from-emerald-900 via-teal-800 to-cyan-900", rating: 4.2, selected: false },
  { id: "c3", style: "Photographic", prompt: "Double exposure: garden flowers overlaid with star field", gradient: "from-blue-900 via-purple-800 to-pink-900", rating: 3.8, selected: false },
  { id: "c4", style: "Abstract", prompt: "Fractal garden patterns dissolving into quantum foam", gradient: "from-amber-900 via-orange-800 to-red-900", rating: 4.7, selected: false },
  { id: "c5", style: "Typographic", prompt: "Bold title treatment with subtle garden vine elements", gradient: "from-zinc-900 via-gray-800 to-stone-900", rating: 3.5, selected: false },
  { id: "c6", style: "Cinematic", prompt: "Wide lens garden at twilight with quantum energy swirls", gradient: "from-rose-900 via-fuchsia-800 to-violet-900", rating: 4.0, selected: false },
];

export const analyticsData: AnalyticsData[] = [
  { month: "Oct", wordsGenerated: 45000, novelsCompleted: 1, tokensUsed: 2100000, cost: 42.5 },
  { month: "Nov", wordsGenerated: 72000, novelsCompleted: 1, tokensUsed: 3400000, cost: 68.0 },
  { month: "Dec", wordsGenerated: 38000, novelsCompleted: 0, tokensUsed: 1800000, cost: 36.0 },
  { month: "Jan", wordsGenerated: 98000, novelsCompleted: 2, tokensUsed: 4600000, cost: 92.0 },
  { month: "Feb", wordsGenerated: 115000, novelsCompleted: 1, tokensUsed: 5200000, cost: 104.0 },
  { month: "Mar", wordsGenerated: 67000, novelsCompleted: 0, tokensUsed: 3100000, cost: 62.0 },
];

export const genres = [
  "Science Fiction", "Fantasy", "Thriller", "Literary Fiction",
  "Romance", "Mystery", "Horror", "Historical Fiction",
  "Cyberpunk", "Gothic Horror", "Dystopian", "Magical Realism",
];

export const pipelinePresets = [
  { name: "Fast Draft", description: "Quick generation with minimal revision passes", stages: 6, estimatedTime: "2-4 hours" },
  { name: "Deep Literary", description: "Multiple revision passes with deep character analysis", stages: 10, estimatedTime: "8-12 hours" },
  { name: "Epic Fantasy", description: "Extended worldbuilding and lore generation", stages: 12, estimatedTime: "12-18 hours" },
  { name: "Cinematic", description: "Visual scene-building focus with pacing analysis", stages: 10, estimatedTime: "6-10 hours" },
  { name: "Atmospheric", description: "Emphasis on mood, setting, and sensory detail", stages: 9, estimatedTime: "6-8 hours" },
];

export const modelOptions = [
  { id: "claude-opus", name: "Claude Opus", provider: "Anthropic", strength: "Planning & Analysis", cost: "$$$" },
  { id: "claude-sonnet", name: "Claude Sonnet", provider: "Anthropic", strength: "Balanced Quality", cost: "$$" },
  { id: "deepseek-r1", name: "DeepSeek R1", provider: "DeepSeek", strength: "Creative Prose", cost: "$" },
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI", strength: "Fast Review", cost: "$$" },
  { id: "gemini-pro", name: "Gemini Pro", provider: "Google", strength: "Research & Facts", cost: "$$" },
];

export function formatNumber(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

export function getStatusColor(status: NovelStatus): string {
  switch (status) {
    case "drafting": return "text-blue-400 bg-blue-400/10 border-blue-400/20";
    case "generating": return "text-violet-400 bg-violet-400/10 border-violet-400/20";
    case "reviewing": return "text-amber-400 bg-amber-400/10 border-amber-400/20";
    case "published": return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
    case "archived": return "text-zinc-400 bg-zinc-400/10 border-zinc-400/20";
  }
}

export function getStageStatusColor(status: string): string {
  switch (status) {
    case "completed": return "text-emerald-400";
    case "active": return "text-violet-400";
    case "failed": return "text-red-400";
    default: return "text-zinc-600";
  }
}
