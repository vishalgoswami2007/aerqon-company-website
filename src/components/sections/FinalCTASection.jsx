import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../ui/Container";

function FinalCTASection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-slate-950 py-32">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-3xl"
        aria-hidden="true"
      />

      <Container>
        <div className="relative rounded-3xl border border-white/10 bg-gradient-to- from-slate-900 to-slate-950 p-12 text-center shadow-2xl shadow-black/40">
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold tracking-widest text-violet-300">
            START BUILDING
          </span>

          <h2 className="mx-auto mt-8 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Building the next generation of
            <span className="block bg-gradient-to- from-violet-300 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
              enterprise software.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-400">
            Discover the AERQON ecosystem and see how our products help
            businesses work smarter, scale faster and build with confidence.
          </p>

          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/products"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to- from-violet-500 to-indigo-500 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-violet-950/50 transition duration-300 hover:-translate-y-1 hover:from-violet-400 hover:to-indigo-400"
            >
              Explore Products

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-semibold text-white">04</p>
              <p className="mt-2 text-sm text-slate-500">
                Enterprise Products
              </p>
            </div>

            <div>
              <p className="text-3xl font-semibold text-white">100%</p>
              <p className="mt-2 text-sm text-slate-500">
                Product Focused
              </p>
            </div>

            <div>
              <p className="text-3xl font-semibold text-white">AI</p>
              <p className="mt-2 text-sm text-slate-500">
                Built Responsibly
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default FinalCTASection;