import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../ui/Container";

function HeroSection() {
  const productSystems = [
    {
      number: "01",
      name: "AERQON Trust",
      category: "Enterprise AI",
      status: "Active",
    },
    {
      number: "02",
      name: "AERQON Commerce",
      category: "Business Operations",
      status: "Incubation",
    },
    {
      number: "03",
      name: "AERQON Cloud",
      category: "Developer Infrastructure",
      status: "Architecture",
    },
    {
      number: "04",
      name: "AERQON Hire",
      category: "Recruitment Technology",
      status: "Research",
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-slate-950">
      {/* Background effects */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to from-white/5 via-transparent to-transparent"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid min-h-screen items-center gap-16 py-24 lg:grid-cols-2 lg:py-32">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-200">
              <Boxes size={16} />
              Independent software product company
            </div>

            <h1 className="mt-8 max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              Engineering intelligence into{" "}
              <span className="bg-gradient-to- from-violet-300 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                real-world systems.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              AERQON designs secure and scalable software products for
              enterprise AI, business operations, developer infrastructure and
              modern recruitment.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/products"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to- from-violet-500 to-indigo-500 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-violet-950/50 transition duration-300 hover:-translate-y-1 hover:from-violet-400 hover:to-indigo-400"
              >
                Explore products

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/engineering"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/10"
              >
                Our engineering

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-12 flex flex-col gap-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:gap-8">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-400" />
                Secure by design
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-400" />
                Built for scale
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-400" />
                AI with human oversight
              </div>
            </div>
          </div>

          {/* Right product card */}
          <div className="relative">
            <div
              className="pointer-events-none absolute inset-8 rounded-full bg-violet-500/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-8">
              <div className="flex items-start justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-violet-300 uppercase">
                    AERQON
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold text-white">
                    Product Systems
                  </h2>

                  <p className="mt-2 text-sm text-slate-400">
                    One ecosystem. Four focused products.
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Building
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {productSystems.map((product) => (
                  <Link
                    key={product.number}
                    to="/products"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-sm font-semibold text-violet-200">
                        {product.number}
                      </span>

                      <div>
                        <h3 className="font-semibold text-white">
                          {product.name}
                        </h3>

                        <p className="mt-1 text-sm text-slate-400">
                          {product.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden text-xs text-slate-500 sm:block">
                        {product.status}
                      </span>

                      <ArrowUpRight
                        size={17}
                        className="text-slate-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                      />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
                <div>
                  <p className="text-xl font-semibold text-white">04</p>
                  <p className="mt-1 text-xs text-slate-500">Products</p>
                </div>

                <div>
                  <p className="text-xl font-semibold text-white">01</p>
                  <p className="mt-1 text-xs text-slate-500">Active build</p>
                </div>

                <div>
                  <p className="text-xl font-semibold text-white">100%</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Product focused
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;