import LegalCards from '../components/LegalCards';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 text-white py-20 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          LEXICON<span className="text-blue-500">.</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8">
          The modern interactive guide to understanding the legal framework. 
          Click on a card below to explore legal domains.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition-transform hover:scale-105 shadow-lg shadow-blue-500/30">
          Get Started
        </button>
      </section>

      {/* Content Section */}
      <section className="flex-grow max-w-5xl mx-auto -mt-10 px-6 pb-20 z-10">
        <LegalCards />
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500 text-sm">
        <p>&copy; 2024 Lexicon Project. Built with Next.js & Tailwind.</p>
      </footer>
    </main>
  );
}