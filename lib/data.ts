import {
  BookOpenText,
  Bot,
  Dna,
  Flame,
  Gamepad2,
  HeartHandshake,
  LayoutDashboard,
  MessagesSquare,
  Mic2,
  Newspaper,
  Palette,
  PawPrint,
  Shuffle,
  Sparkles,
  Swords,
  WandSparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type ModuleId =
  | "hub"
  | "creator"
  | "genetics"
  | "chat"
  | "drama"
  | "fanfic"
  | "dating"
  | "gossip"
  | "fusion"
  | "roulette"
  | "roast"
  | "quiz"
  | "games";

export type NavItem = {
  id: ModuleId;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  accent: string;
  badge?: string;
};

export const navItems: NavItem[] = [
  { id: "hub", label: "FurHub", shortLabel: "Hub", icon: LayoutDashboard, accent: "var(--blue)" },
  { id: "creator", label: "Fursona Creator", shortLabel: "Create", icon: Palette, accent: "var(--pink)" },
  { id: "genetics", label: "Genetic Machine", shortLabel: "Genetics", icon: Dna, accent: "var(--red)", badge: "HOT" },
  { id: "chat", label: "Group Chat", shortLabel: "Chat", icon: MessagesSquare, accent: "var(--blue)", badge: "3" },
  { id: "drama", label: "Drama Engine", shortLabel: "Drama", icon: Zap, accent: "var(--violet)", badge: "NEW" },
  { id: "fanfic", label: "Fanfic Engine", shortLabel: "Stories", icon: BookOpenText, accent: "var(--indigo)" },
  { id: "dating", label: "Furry Dating", shortLabel: "Discover", icon: HeartHandshake, accent: "var(--orange)" },
  { id: "gossip", label: "Gossip Paper", shortLabel: "Gossip", icon: Newspaper, accent: "var(--yellow)" },
  { id: "fusion", label: "Fursona Fusion", shortLabel: "Fusion", icon: Sparkles, accent: "var(--green)", badge: "POLY" },
  { id: "roulette", label: "Fur Roulette", shortLabel: "Roulette", icon: Shuffle, accent: "var(--violet)" },
  { id: "roast", label: "FurRoast Challenge", shortLabel: "Roast", icon: Mic2, accent: "var(--orange)" },
  { id: "quiz", label: "Fursona Quiz", shortLabel: "Quiz", icon: PawPrint, accent: "var(--violet)", badge: "NEW" },
  { id: "games", label: "Fur-Games", shortLabel: "Games", icon: Gamepad2, accent: "var(--blue)", badge: "BETA" },
];

export type Fursona = {
  id: string;
  name: string;
  species: string;
  role: string;
  bio: string;
  color: string;
  secondary: string;
  status: string;
  stats: Record<"Affection" | "Attraction" | "Trust" | "Jealousy" | "Fear" | "Rivalry", number>;
};

export const fursonas: Fursona[] = [
  { id: "zephyr", name: "Zephyr", species: "Arctic fox", role: "Chaos streamer", bio: "Quiet in person, legendary in the group chat. Collects rare mods and impossible dares.", color: "#4d96ff", secondary: "#c77dff", status: "Building a new AU", stats: { Affection: 72, Attraction: 61, Trust: 68, Jealousy: 24, Fear: 8, Rivalry: 20 } },
  { id: "roko", name: "Roko", species: "Dragon wolf", role: "Hoard keeper", bio: "Confident, generous, and only occasionally on fire. Makes excellent midnight pastries.", color: "#ff6b6b", secondary: "#ff9f4a", status: "Hosting game night", stats: { Affection: 88, Attraction: 79, Trust: 75, Jealousy: 45, Fear: 5, Rivalry: 60 } },
  { id: "luna", name: "Luna", species: "Snow leopard", role: "Cryptic oracle", bio: "Moves between cities like smoke and knows exactly which secret you almost posted.", color: "#c77dff", secondary: "#ff4db8", status: "Reading the timeline", stats: { Affection: 50, Attraction: 94, Trust: 30, Jealousy: 70, Fear: 62, Rivalry: 80 } },
  { id: "byte", name: "Byte", species: "Sergal", role: "Systems tinkerer", bio: "Unlimited enthusiasm, zero filter, and an alarming collection of mechanical keyboards.", color: "#6bcb77", secondary: "#4d96ff", status: "Online now", stats: { Affection: 95, Attraction: 55, Trust: 88, Jealousy: 10, Fear: 2, Rivalry: 15 } },
  { id: "vex", name: "Vex", species: "Demon fox", role: "Professional schemer", bio: "A meticulous mastermind whose five-year plan keeps being interrupted by cozy games.", color: "#ff9f4a", secondary: "#ff4db8", status: "Plotting quietly", stats: { Affection: 40, Attraction: 85, Trust: 20, Jealousy: 88, Fear: 75, Rivalry: 95 } },
];

export const species = ["Wolf", "Fox", "Arctic fox", "Cat", "Dragon", "Snow leopard", "Otter", "Rabbit", "Sergal", "Gryphon", "Kitsune", "Protogen"];

export const gossip = [
  { tag: "DRAMA", title: "A coffee order became a three-channel debate", detail: "Roko says the flames were entirely incidental.", time: "12 min" },
  { tag: "LORE", title: "Zephyr quietly shipped a fourteenth reference-sheet revision", detail: "The new timeline contains one suspiciously specific moon.", time: "1 hr" },
  { tag: "SOCIAL", title: "Blanket-sharing incident ruled ‘probably platonic’", detail: "Byte has declined to elaborate. Luna already has receipts.", time: "3 hr" },
  { tag: "GAMES", title: "Cyberpup speedrun record broken during game night", detail: "Celebration immediately crashed the lobby.", time: "Yesterday" },
];

export const quickModules = [
  { id: "creator" as const, title: "Create a fursona", description: "Build appearance, voice, lore, wardrobe and secrets.", icon: WandSparkles },
  { id: "genetics" as const, title: "Mix the bloodlines", description: "Preview traits across life stages with a visual lineage.", icon: Dna },
  { id: "drama" as const, title: "Start some drama", description: "Choose a cast and tune the intensity from mild to nuclear.", icon: Swords },
  { id: "fanfic" as const, title: "Write a new canon", description: "Generate an AO3-style story and save events to lore.", icon: BookOpenText },
  { id: "chat" as const, title: "Open the group chat", description: "Talk in character and watch relationships evolve.", icon: MessagesSquare },
  { id: "roulette" as const, title: "Surprise me", description: "Spin up a complete, editable character concept.", icon: Bot },
  { id: "quiz" as const, title: "Find your species", description: "Seven questions, eight species, one very confident verdict.", icon: PawPrint },
];

export const gameTitles = ["The Last of Paws", "Cyberpup 2077", "Final Furantasy", "Overwoof 2", "Furry Cart", "Five Nights at Furry's"];

export const intensityLevels = [
  { label: "Normal", description: "Mild disagreement, lingering vibes.", color: "#6bcb77" },
  { label: "Spicy", description: "Receipts are being located.", color: "#4d96ff" },
  { label: "Chaos", description: "Someone has opened the archive.", color: "#ffd93d" },
  { label: "Scorched", description: "Third parties are now involved.", color: "#ff9f4a" },
  { label: "Nuclear", description: "The timeline will remember this.", color: "#ff6b6b" },
];

export const appMeta = { name: "FurNiverse", version: "Phase 1.0", tagline: "Build characters. Create chemistry. Shape the canon." };

export const utilityIcons = { Flame };
