import { NextResponse } from "next/server";
import { z } from "zod";

const requestSchema = z.object({
  feature: z.enum(["reference-sheet", "genetics", "drama", "fanfic", "fusion", "roulette", "roast"]),
  prompt: z.string().trim().min(1).max(8_000),
  characterIds: z.array(z.string().min(1).max(80)).max(8).default([]),
  options: z.record(z.string(), z.unknown()).default({}),
});

const previews: Record<z.infer<typeof requestSchema>["feature"], string> = {
  "reference-sheet": "Reference-sheet prompt accepted. Add an image provider to render the final turnaround.",
  genetics: "Inherited traits favor the first character's palette and the second character's ear shape.",
  drama: "A quiet misunderstanding becomes a group-chat event after an old screenshot resurfaces.",
  fanfic: "The city went dark at 11:42, but the shared wiki kept writing.",
  fusion: "The fusion retains both source voices and expresses a new, independent identity.",
  roulette: "Moth-kitsune archivist with constellation markings and a talent for finding lost stories.",
  roast: "Your master plan has more cozy-game detours than actual milestones.",
};

export async function POST(request: Request) {
  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid generation request", issues: parsed.error.flatten() }, { status: 400 });
  }

  // This is the stable provider boundary. Replace the preview adapter with the
  // chosen AI SDK without changing any client-side feature contract.
  return NextResponse.json({
    id: crypto.randomUUID(),
    status: "preview",
    feature: parsed.data.feature,
    output: previews[parsed.data.feature],
    providerConfigured: Boolean(process.env.OPENAI_API_KEY),
    createdAt: new Date().toISOString(),
  });
}
