function App() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/60 via-slate-950 to-slate-950"
      />

      <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-7">
        <a href="/" className="text-sm font-semibold tracking-[0.2em] text-white">
          MY PORTFOLIO
        </a>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          React · Vite · Tailwind CSS
        </span>
      </header>

      <main className="relative mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-20">
        <div className="max-w-3xl">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-indigo-300">
            A fresh canvas
          </p>
          <h1 className="text-5xl font-semibold leading-tight tracking-tight text-white sm:text-7xl">
            Your next idea
            <br />
            starts <span className="text-indigo-300">here.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
            A clean React app, powered by Vite and styled with Tailwind CSS.
            Make this space your own.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              className="rounded-lg bg-indigo-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
              href="https://tailwindcss.com/docs"
              target="_blank"
              rel="noreferrer"
            >
              Explore Tailwind
            </a>
            <a
              className="rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              href="https://react.dev/learn"
              target="_blank"
              rel="noreferrer"
            >
              Learn React
            </a>
          </div>
        </div>
      </main>

      <footer className="relative mx-auto w-full max-w-6xl px-6 py-6 text-sm text-slate-400">
        Built with React, Vite, and Tailwind CSS.
      </footer>
    </div>
  )
}

export default App
