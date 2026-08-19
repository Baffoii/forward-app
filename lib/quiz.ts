export type SpeciesId = "wolf" | "fox" | "dog" | "cat" | "bigcat" | "otter" | "rabbit" | "dragon";

export type QuizOption = { species: SpeciesId; label: string };
export type QuizQuestion = { tag: string; text: string; options: QuizOption[] };
export type SpeciesTraits = { pack: number; chaos: number; soft: number };
export type SpeciesProfile = { emoji: string; name: string; epithet: string; desc: string; traits: SpeciesTraits };

export const QUESTIONS: QuizQuestion[] = [
  {
    tag: "the jungle-instinct opener",
    text: "You wake up in a forest clearing with zero memory of how you got there. Gut reaction?",
    options: [
      { species: "wolf", label: "Howl once, see who howls back" },
      { species: "fox", label: "Quietly case the place for exits and snacks" },
      { species: "dog", label: "Assume this is the best thing that's ever happened to you" },
      { species: "cat", label: "Demand to know who's responsible for this inconvenience" },
      { species: "bigcat", label: "Climb the tallest thing and claim it" },
      { species: "otter", label: "Find water — there's always a river somewhere" },
      { species: "rabbit", label: "Stay very still and hope the forest forgets about you" },
      { species: "dragon", label: "Assume you can fly and test the theory immediately" },
    ],
  },
  {
    tag: "the social-battery check",
    text: "It's the best party of the year. Where are you at hour three?",
    options: [
      { species: "wolf", label: "In the kitchen, quietly running the whole operation" },
      { species: "fox", label: "Working the room, collecting secrets and numbers" },
      { species: "dog", label: "In the middle of the dance floor, hyping up strangers" },
      { species: "cat", label: "On the one good couch, holding court from a distance" },
      { species: "bigcat", label: "Left twenty minutes ago without telling anyone" },
      { species: "otter", label: "Started a game nobody agreed to play, and it's working" },
      { species: "rabbit", label: "Hiding in the host's room with their dog" },
      { species: "dragon", label: "Made an entrance. Everyone's still talking about it" },
    ],
  },
  {
    tag: "the refuel question",
    text: "Long day. What actually fixes it?",
    options: [
      { species: "wolf", label: "A home-cooked meal shared with people you trust" },
      { species: "fox", label: "Whatever's cleverly repurposed from the leftovers" },
      { species: "dog", label: "Anything, immediately, shared with a friend" },
      { species: "cat", label: "Something specific that only you're allowed to touch" },
      { species: "bigcat", label: "A meal you hunted down yourself, one way or another" },
      { species: "otter", label: "A snack eaten while floating in some body of water" },
      { species: "rabbit", label: "Tea, a blanket, total silence" },
      { species: "dragon", label: "Something dramatic and too spicy for anyone else" },
    ],
  },
  {
    tag: "the pressure test",
    text: "Something's gone wrong and everyone's looking at you. Your move?",
    options: [
      { species: "wolf", label: "Rally the group and handle it together" },
      { species: "fox", label: "Talk your way sideways out of it" },
      { species: "dog", label: "Panic visibly, then fix it out of sheer loyalty" },
      { species: "cat", label: "Pretend you meant to do that" },
      { species: "bigcat", label: "Handle it alone, quietly, never mention it again" },
      { species: "otter", label: "Turn it into a bit so nobody notices you're stressed" },
      { species: "rabbit", label: "Freeze completely, then quietly disappear" },
      { species: "dragon", label: "Overcorrect dramatically and make it iconic" },
    ],
  },
  {
    tag: "the dream-den question",
    text: "Pick your dream den.",
    options: [
      { species: "wolf", label: "A cabin full of people who'd fight for me" },
      { species: "fox", label: "A cluttered burrow only I know the layout of" },
      { species: "dog", label: "Anywhere my favorite people already are" },
      { species: "cat", label: "A sunbeam. Any sunbeam. Well-defended." },
      { species: "bigcat", label: "A ridge overlooking everything, alone, on purpose" },
      { species: "otter", label: "A houseboat, obviously" },
      { species: "rabbit", label: "A soft burrow with exactly one entrance" },
      { species: "dragon", label: "A hoard-worthy lair no one's allowed to reorganize" },
    ],
  },
  {
    tag: "the personal-motto question",
    text: "Which of these is basically your motto?",
    options: [
      { species: "wolf", label: "We move as one, or we don't move at all" },
      { species: "fox", label: "There's always another way in" },
      { species: "dog", label: "Everyone I meet is a friend I haven't annoyed yet" },
      { species: "cat", label: "I didn't ask, and I'm still right" },
      { species: "bigcat", label: "I don't compete. I just win quietly" },
      { species: "otter", label: "If it's not a little bit fun, what's the point" },
      { species: "rabbit", label: "Small, soft, and severely underestimated" },
      { species: "dragon", label: "Go big, or don't bother showing up" },
    ],
  },
  {
    tag: "the no-take-backs closer",
    text: "A suspiciously confident forest spirit offers to make you your fursona, permanently. You say:",
    options: [
      { species: "wolf", label: "Only if my whole pack comes too" },
      { species: "fox", label: "Yes — but I'm negotiating the terms first" },
      { species: "dog", label: "YES. Immediately. Where do I sign" },
      { species: "cat", label: "I'll consider it. Make your case." },
      { species: "bigcat", label: "Obviously. I was already basically living as this" },
      { species: "otter", label: "Sure, sounds fun, worry about consequences later" },
      { species: "rabbit", label: "Absolutely not, that's a lot of commitment" },
      { species: "dragon", label: "Finally. This was always the plan" },
    ],
  },
];

export const SPECIES: Record<SpeciesId, SpeciesProfile> = {
  wolf: {
    emoji: "🐺",
    name: "The Wolf",
    epithet: "The Loyal Second-in-Command",
    desc: "You run everything through the pack filter: is this good for the people I love? You're not bossy — you just have strong opinions about who's watching everyone's back.",
    traits: { pack: 5, chaos: 2, soft: 3 },
  },
  fox: {
    emoji: "🦊",
    name: "The Fox",
    epithet: "The Clever Improviser",
    desc: "You collect angles quietly and constantly. Playful right up until it matters, then suspiciously well-prepared.",
    traits: { pack: 2, chaos: 4, soft: 2 },
  },
  dog: {
    emoji: "🐶",
    name: "The Dog",
    epithet: "The Golden-Hearted Hype Squad",
    desc: "Unfiltered, exactly as happy to see people as you look. No subtext — just genuine loyalty, loudly expressed.",
    traits: { pack: 5, chaos: 3, soft: 5 },
  },
  cat: {
    emoji: "🐱",
    name: "The Cat",
    epithet: "The Elegant Menace",
    desc: "You don't perform affection, you dispense it — rarely, as a reward. Not cold. Curated.",
    traits: { pack: 1, chaos: 3, soft: 2 },
  },
  bigcat: {
    emoji: "🦁",
    name: "The Big Cat",
    epithet: "The Ambitious Loner",
    desc: "You'd rather win quietly and disappear than win loudly and stick around for applause.",
    traits: { pack: 2, chaos: 2, soft: 1 },
  },
  otter: {
    emoji: "🦦",
    name: "The Otter",
    epithet: "The Chaotic Good-Time Machine",
    desc: "You're the reason the group chat has 400 unread messages by 9am. Fun is a baseline requirement.",
    traits: { pack: 4, chaos: 5, soft: 4 },
  },
  rabbit: {
    emoji: "🐰",
    name: "The Rabbit",
    epithet: "The Soft-Spoken Secret Weapon",
    desc: "Soft on purpose, consistently underestimated. Notices everything, says little, usually right.",
    traits: { pack: 3, chaos: 1, soft: 5 },
  },
  dragon: {
    emoji: "🐉",
    name: "The Dragon",
    epithet: "The Certified Main Character",
    desc: "Never a background character, stopped apologizing for it. Big presence, bigger opinions, dramatic taste that always lands.",
    traits: { pack: 3, chaos: 5, soft: 2 },
  },
};

export const SPECIES_IDS = Object.keys(SPECIES) as SpeciesId[];

/** Accent token per species, drawn from the existing palette in app/globals.css. */
export const speciesAccent: Record<SpeciesId, string> = {
  wolf: "var(--blue)",
  fox: "var(--orange)",
  dog: "var(--yellow)",
  cat: "var(--pink)",
  bigcat: "var(--red)",
  otter: "var(--green)",
  rabbit: "var(--violet)",
  dragon: "var(--indigo)",
};

export const traitLabels: { key: keyof SpeciesTraits; label: string; accent: string }[] = [
  { key: "pack", label: "Pack Energy", accent: "var(--blue)" },
  { key: "chaos", label: "Chaos Levels", accent: "var(--orange)" },
  { key: "soft", label: "Marshmallow Core", accent: "var(--pink)" },
];

export const TRAIT_MAX = 5;

export type QuizResult = {
  winner: SpeciesId;
  packmates: SpeciesId[];
  spread: { species: SpeciesId; score: number }[];
};

export function tally(answers: SpeciesId[]): Record<SpeciesId, number> {
  const scores = Object.fromEntries(SPECIES_IDS.map((id) => [id, 0])) as Record<SpeciesId, number>;
  for (const answer of answers) scores[answer] += 1;
  return scores;
}

/**
 * Highest count wins. Ties for first are broken at random so replaying the same
 * answers can surface a different fursona. `pick` is injectable for tests.
 */
export function scoreQuiz(answers: SpeciesId[], pick: (length: number) => number = (length) => Math.floor(Math.random() * length)): QuizResult {
  const scores = tally(answers);
  const spread = SPECIES_IDS.map((species) => ({ species, score: scores[species] })).sort((a, b) => b.score - a.score || SPECIES_IDS.indexOf(a.species) - SPECIES_IDS.indexOf(b.species));
  const top = spread[0].score;
  const tied = spread.filter((entry) => entry.score === top).map((entry) => entry.species);
  const winner = tied[Math.min(Math.max(pick(tied.length), 0), tied.length - 1)];
  const packmates = spread.filter((entry) => entry.species !== winner && entry.score > 0).slice(0, 2).map((entry) => entry.species);
  return { winner, packmates, spread };
}
