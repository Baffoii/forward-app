"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, PawPrint, RotateCcw, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { GlowCard, TextEffect } from "@/components/motion-primitives";
import {
  QUESTIONS,
  SPECIES,
  TRAIT_MAX,
  scoreQuiz,
  speciesAccent,
  traitLabels,
  type QuizResult,
  type SpeciesId,
} from "@/lib/quiz";

const OPTION_KEYS = "ABCDEFGH";

function Meter({ label, value, max, accent, valueLabel, className }: { label: string; value: number; max: number; accent: string; valueLabel: string; className?: string }) {
  const reduce = useReducedMotion();
  const percent = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div className={className ? `metric ${className}` : "metric"}>
      <div className="metric-head">
        <span>{label}</span>
        <span className="quiz-meter-value">{valueLabel}</span>
      </div>
      <div className="metric-track" role="img" aria-label={`${label}: ${valueLabel}`}>
        <motion.div
          className="metric-fill"
          style={{ "--metric": accent } as CSSProperties}
          initial={reduce ? { width: `${percent}%` } : { width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

function Result({ result, onRestart }: { result: QuizResult; onRestart: () => void }) {
  const reduce = useReducedMotion();
  const profile = SPECIES[result.winner];
  const accent = speciesAccent[result.winner];
  return (
    <div className="grid dashboard-grid quiz-result-grid">
      <GlowCard className="panel" accent={accent}>
        <motion.div
          className="quiz-result-hero"
          initial={reduce ? false : { opacity: 0, scale: 0.86, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 30, mass: 0.8 }}
        >
          <span className="quiz-emoji" aria-hidden="true">{profile.emoji}</span>
          <h2 className="quiz-result-name"><TextEffect className="gradient-text">{profile.name}</TextEffect></h2>
          <span className="eyebrow">{profile.epithet}</span>
          <p className="page-description quiz-result-copy">{profile.desc}</p>
        </motion.div>
        <div className="grid" style={{ gap: 4 }}>
          {traitLabels.map((trait) => (
            <Meter
              key={trait.key}
              label={trait.label}
              value={profile.traits[trait.key]}
              max={TRAIT_MAX}
              accent={trait.accent}
              valueLabel={`${profile.traits[trait.key]} / ${TRAIT_MAX}`}
            />
          ))}
        </div>
        <div className="quiz-footer" style={{ marginTop: 18 }}>
          <button className="secondary-button" onClick={onRestart}><RotateCcw size={14} />Take it again</button>
        </div>
      </GlowCard>
      <div className="grid" style={{ alignContent: "start" }}>
        <section className="card panel">
          <h3 className="section-title">Your packmates</h3>
          {result.packmates.length > 0 ? (
            <div className="fursona-list">
              {result.packmates.map((id) => (
                <div className="fursona-row" key={id}>
                  <span className="stat-icon" style={{ "--accent": speciesAccent[id] } as CSSProperties} aria-hidden="true">{SPECIES[id].emoji}</span>
                  <div className="fursona-info">
                    <strong>{SPECIES[id].name}</strong>
                    <span>{SPECIES[id].epithet}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="page-description">A clean sweep — every single answer pointed the same way.</p>
          )}
        </section>
        <section className="card panel">
          <h3 className="section-title">The full spread</h3>
          <div className="quiz-spread">
            {result.spread.map(({ species, score }) => (
              <Meter
                key={species}
                className={`quiz-spread-row${species === result.winner ? " is-winner" : ""}`}
                label={`${SPECIES[species].emoji} ${SPECIES[species].name}`}
                value={score}
                max={QUESTIONS.length}
                accent={speciesAccent[species]}
                valueLabel={`${score} / ${QUESTIONS.length}`}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function FursonaQuiz({ notify }: { notify: (message: string) => void }) {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<SpeciesId[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const questionId = useId();
  const index = answers.length;
  const question = QUESTIONS[index];

  useEffect(() => {
    if (started && !result) questionRef.current?.focus();
  }, [started, index, result]);

  const answer = (species: SpeciesId) => {
    const next = [...answers, species];
    setAnswers(next);
    if (next.length === QUESTIONS.length) {
      const scored = scoreQuiz(next);
      setResult(scored);
      notify(`You are ${SPECIES[scored.winner].name}`);
    }
  };
  const back = () => setAnswers((current) => current.slice(0, -1));
  const restart = () => { setAnswers([]); setResult(null); setStarted(true); };

  return (
    <div className="quiz-page">
      <AnimatePresence mode="wait" initial={false}>
        {result ? (
          <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Result result={result} onRestart={restart} />
          </motion.div>
        ) : !started ? (
          <motion.div key="intro" className="quiz-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <GlowCard className="panel" accent="var(--violet)">
              <div className="empty-state">
                <div>
                  <PawPrint aria-hidden="true" />
                  <h2 className="section-title" style={{ margin: "14px 0 7px", fontSize: 18 }}>Seven questions. Eight species. One verdict.</h2>
                  <p>Answer honestly — or don&rsquo;t, we can&rsquo;t tell. You&rsquo;ll get a species, three trait meters, your closest packmates, and the full point spread.</p>
                  <button className="primary-button" onClick={() => setStarted(true)}><Sparkles size={15} />Start the quiz</button>
                </div>
              </div>
            </GlowCard>
          </motion.div>
        ) : (
          <motion.div key={`q-${index}`} className="quiz-shell" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}>
            <section className="card panel quiz-panel" aria-labelledby={questionId}>
              <div className="quiz-progress">
                <div className="quiz-progress-head">
                  <span>{`Question ${index + 1} of ${QUESTIONS.length}`}</span>
                  <span className="tag">{question.tag}</span>
                </div>
                <div className="metric-track" role="progressbar" aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={index} aria-label="Quiz progress">
                  <motion.div className="metric-fill" style={{ "--metric": "var(--violet)" } as CSSProperties} animate={{ width: `${(index / QUESTIONS.length) * 100}%` }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} />
                </div>
              </div>
              <h2 className="quiz-question" id={questionId} ref={questionRef} tabIndex={-1}>{question.text}</h2>
              <div className="selection-list" role="group" aria-labelledby={questionId}>
                {question.options.map((option, position) => (
                  <button
                    key={option.species}
                    type="button"
                    className="select-card quiz-option"
                    style={{ "--accent": speciesAccent[option.species] } as CSSProperties}
                    onClick={() => answer(option.species)}
                  >
                    <span className="quiz-option-index" aria-hidden="true">{OPTION_KEYS[position]}</span>
                    <span className="quiz-option-label">{option.label}</span>
                  </button>
                ))}
              </div>
              <div className="quiz-footer">
                <button className="secondary-button" onClick={back} disabled={index === 0}><ArrowLeft size={14} />Back</button>
                <button className="secondary-button" onClick={restart}><RotateCcw size={14} />Start over</button>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
