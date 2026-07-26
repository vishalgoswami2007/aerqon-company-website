import {
  BrainCircuit,
  Database,
  LockKeyhole,
  Network,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const engineeringPrinciples = [
  {
    icon: LockKeyhole,
    number: "01",
    title: "Security by design",
    description:
      "Security is built into architecture, permissions, data access and deployment from the beginning.",
  },
  {
    icon: Database,
    number: "02",
    title: "Systems built for scale",
    description:
      "Our products are designed to handle growing users, data and business operations without unnecessary complexity.",
  },
  {
    icon: BrainCircuit,
    number: "03",
    title: "Practical intelligence",
    description:
      "We use AI where it creates measurable value, with clear controls and human oversight.",
  },
  {
    icon: Network,
    number: "04",
    title: "Connected architecture",
    description:
      "Every system is designed around reliable APIs, reusable services and clean product integrations.",
  },
];

function EngineeringSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-slate-900 py-32">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl"
        aria-hidden="true"
      />

      <Container>
        <div className="relative">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-end">
            <SectionHeading
              eyebrow="ENGINEERING"
              title="Built with discipline, not unnecessary complexity."
              description="AERQON combines product thinking, reliable architecture and modern engineering practices to create software that can grow with real businesses."
            />

            <div className="lg:flex lg:justify-end">
              <Link
                to="/engineering"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/10"
              >
                Explore our engineering

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
            {engineeringPrinciples.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group bg-slate-950 p-8 transition duration-300 hover:bg-violet-950/30 sm:p-10"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition duration-300 group-hover:border-violet-400/40 group-hover:bg-violet-500 group-hover:text-white">
                      <Icon size={27} />
                    </div>

                    <span className="text-sm font-semibold tracking-widest text-slate-600 transition duration-300 group-hover:text-violet-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-10 text-2xl font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-md leading-8 text-slate-400">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-3xl font-semibold text-white">API-first</p>
              <p className="mt-2 text-sm text-slate-400">
                Modular and connected systems
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-3xl font-semibold text-white">Secure</p>
              <p className="mt-2 text-sm text-slate-400">
                Controlled access and data protection
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-3xl font-semibold text-white">Scalable</p>
              <p className="mt-2 text-sm text-slate-400">
                Architecture designed for growth
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default EngineeringSection;