"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap">
      <main id="main" className="narrow stack">
        <h1 className="model-name">Something went wrong</h1>
        <p className="lede">The showroom could not load this page.</p>
        <button className="btn primary desk-auto" type="button" onClick={reset}>
          Try again
        </button>
      </main>
    </div>
  );
}
