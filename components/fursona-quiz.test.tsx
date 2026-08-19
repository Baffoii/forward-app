import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FursonaQuiz } from "@/components/fursona-quiz";
import { QUESTIONS, SPECIES, scoreQuiz, tally, type SpeciesId } from "@/lib/quiz";

async function start() {
  const notify = vi.fn();
  render(<FursonaQuiz notify={notify} />);
  fireEvent.click(screen.getByRole("button", { name: /start the quiz/i }));
  await screen.findByText("Question 1 of 7");
  return notify;
}

async function answerAll(species: SpeciesId) {
  for (const [position, question] of QUESTIONS.entries()) {
    const option = question.options.find((item) => item.species === species)!;
    fireEvent.click(await screen.findByRole("button", { name: option.label }));
    if (position < QUESTIONS.length - 1) await screen.findByText(`Question ${position + 2} of 7`);
  }
}

describe("quiz scoring", () => {
  it("tallies every answer against its species", () => {
    expect(tally(["wolf", "wolf", "fox"])).toMatchObject({ wolf: 2, fox: 1, dragon: 0 });
  });

  it("returns the most-picked species with two runners-up and the full spread", () => {
    const result = scoreQuiz(["wolf", "wolf", "wolf", "fox", "fox", "otter", "cat"], () => 0);
    expect(result.winner).toBe("wolf");
    expect(result.packmates).toEqual(["fox", "cat"]);
    expect(result.spread).toHaveLength(8);
    expect(result.spread.reduce((total, entry) => total + entry.score, 0)).toBe(QUESTIONS.length);
  });

  it("breaks a tie for first place using the injected picker", () => {
    const answers: SpeciesId[] = ["wolf", "wolf", "fox", "fox", "dog", "dog", "cat"];
    expect(scoreQuiz(answers, () => 0).winner).toBe("wolf");
    expect(scoreQuiz(answers, () => 1).winner).toBe("fox");
    expect(scoreQuiz(answers, () => 2).winner).toBe("dog");
  });

  it("omits species nobody picked from the packmates", () => {
    expect(scoreQuiz(Array(7).fill("dragon") as SpeciesId[], () => 0).packmates).toEqual([]);
  });
});

describe("FursonaQuiz", () => {
  it("walks through all seven questions and reports progress", async () => {
    await start();
    expect(screen.getByText("Question 1 of 7")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: QUESTIONS[0].text })).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
    fireEvent.click(screen.getByRole("button", { name: /howl once, see who howls back/i }));
    expect(await screen.findByText("Question 2 of 7")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
  });

  it("lets you step back to the previous question", async () => {
    await start();
    expect(screen.getByRole("button", { name: /^back$/i })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: /howl once, see who howls back/i }));
    await screen.findByText("Question 2 of 7");
    fireEvent.click(screen.getByRole("button", { name: /^back$/i }));
    expect(await screen.findByText("Question 1 of 7")).toBeInTheDocument();
  });

  it("shows the species, its traits, packmates and the full spread", async () => {
    const notify = await start();
    await answerAll("otter");
    expect(await screen.findByRole("heading", { name: SPECIES.otter.name })).toBeInTheDocument();
    expect(screen.getByText(SPECIES.otter.epithet)).toBeInTheDocument();
    expect(screen.getByLabelText("Pack Energy: 4 / 5")).toBeInTheDocument();
    expect(screen.getByLabelText("Chaos Levels: 5 / 5")).toBeInTheDocument();
    expect(screen.getByLabelText("Marshmallow Core: 4 / 5")).toBeInTheDocument();
    const spread = within(screen.getByRole("heading", { name: /the full spread/i }).parentElement!);
    expect(spread.getByLabelText(/The Otter: 7 \/ 7/)).toBeInTheDocument();
    expect(spread.getByLabelText(/The Dragon: 0 \/ 7/)).toBeInTheDocument();
    expect(notify).toHaveBeenCalledWith("You are The Otter");
  });

  it("restarts back to question one from the result", async () => {
    await start();
    await answerAll("rabbit");
    fireEvent.click(await screen.findByRole("button", { name: /take it again/i }));
    expect(await screen.findByText("Question 1 of 7")).toBeInTheDocument();
  });
});
