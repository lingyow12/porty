import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import WordPressServices from "./components/WordPressServices";
import WordPressArchitecture from "./components/WordPressArchitecture";
import Process from "./components/Process";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

/**
 * One-page developer portfolio.
 *
 * Architecture note: data lives in src/data, the headless-WordPress layer
 * lives in src/lib/wordpress and every section is an isolated component —
 * the same tree maps 1:1 onto a Next.js App Router project
 * (page.tsx importing these sections, metadata in app/layout).
 */
export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a
        href="#main"
        className="sr-only z-[70] rounded-md bg-emerald-500 px-4 py-2 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>

      {/* Ambient layers */}
      <div aria-hidden="true" className="bg-grid fixed inset-0 -z-20 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_20%,transparent_78%)]" />
      <div aria-hidden="true" className="fixed inset-0 -z-20">
        <div className="animate-drift absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-emerald-500/[0.07] blur-3xl" />
        <div className="animate-drift absolute top-1/3 -right-52 h-[30rem] w-[30rem] rounded-full bg-wp-500/[0.06] blur-3xl [animation-delay:-4s]" />
      </div>
      <div aria-hidden="true" className="noise pointer-events-none fixed inset-0 z-[60] opacity-[0.035] dark:opacity-[0.05]" />

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <WordPressServices />
        <WordPressArchitecture />
        <Process />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
