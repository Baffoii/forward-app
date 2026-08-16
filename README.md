# FurNiverse

A production-oriented Next.js application for creating fursonas, simulating relationships, chatting in character, generating story and drama previews, discovering compatible characters, and building an evolving shared canon.

## Included in Phase 1

- Responsive FurHub dashboard and shared Vibe Meter
- Fursona creator with appearance, personality, lore, privacy, and reference-sheet setup
- Genetic lineage, multi-character fusion, and random character labs
- Group chat with a relationship engine
- Drama and fanfiction generation workflows
- Consent-first social discovery and roasting flows
- Daily gossip digest and game library
- Validated generation API boundary with deterministic previews when no AI provider is configured
- Unit, end-to-end, type, lint, build, health, and CI checks

## Local development

Requirements: Node.js 20.9 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env.local` only when connecting a provider. The complete UI runs without an API key.

## Quality checks

```bash
pnpm check
pnpm test:e2e
```

## Architecture

The app uses the Next.js App Router, strict TypeScript, Tailwind CSS design tokens, Motion-powered interaction primitives, Lucide icons, Zod-validated server input, and a provider-neutral generation route. The current local preview adapter is deliberately isolated so a production model client can be added without changing feature screens.

The visual system follows the current Figma Make palette: warm plum surfaces, blush-white text, and pride-spectrum accents. Components use semantic CSS variables instead of hard-coded per-screen themes.
