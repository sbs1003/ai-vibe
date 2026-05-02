import ThreeScene from "@/components/ThreeScene"

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black text-white">
      <ThreeScene />

      <div className="z-10 flex flex-col items-center gap-6 px-6 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
          AI Vibe <span className="text-indigo-500">Coding Expert</span>
        </h1>
        <p className="max-w-2xl text-lg text-zinc-400 sm:text-xl">
          Mastering the art of prompt engineering, agentic workflows, and building the future with AI.
        </p>
        <div className="flex gap-4">
          <button className="rounded-full bg-indigo-600 px-8 py-3 font-semibold text-white transition-all hover:bg-indigo-500 hover:scale-105">
            Explore My Work
          </button>
          <button className="rounded-full border border-zinc-700 bg-zinc-900/50 px-8 py-3 font-semibold text-white backdrop-blur-sm transition-all hover:bg-zinc-800">
            Premium Access
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-sm text-zinc-500">
        © {new Date().getFullYear()} AI Vibe Coding Expert
      </div>
    </main>
  );
}
