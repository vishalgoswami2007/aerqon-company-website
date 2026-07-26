import { Globe, Cpu, ShieldCheck } from "lucide-react";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const visionItems = [
  {
    icon: Globe,
    title: "Global Products",
    description:
      "We build software that solves real business problems for companies around the world.",
  },
  {
    icon: Cpu,
    title: "AI With Purpose",
    description:
      "Artificial intelligence should improve productivity, not replace thoughtful decision making.",
  },
  {
    icon: ShieldCheck,
    title: "Long-Term Reliability",
    description:
      "Every AERQON product is designed to remain secure, maintainable and scalable for years.",
  },
];

function VisionSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-slate-900 py-32">
      <div
        className="pointer-events-none absolute left-0 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl"
        aria-hidden="true"
      />

      <Container>
        <SectionHeading
          eyebrow="OUR VISION"
          title="Building software that businesses can trust."
          description="Our mission is to create intelligent software systems that simplify work, improve decision making and help organizations scale with confidence."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {visionItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-violet-500/10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300 transition duration-300 group-hover:bg-violet-500 group-hover:text-white">
                  <Icon size={28} />
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default VisionSection;