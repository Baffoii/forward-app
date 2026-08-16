"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="error-page">
      <div className="error-card">
        <span className="eyebrow">Something drifted off course</span>
        <h1>The universe hit a snag.</h1>
        <p>Your characters are safe. Try rebuilding this view.</p>
        <button className="primary-button" onClick={reset}>Try again</button>
      </div>
    </main>
  );
}
