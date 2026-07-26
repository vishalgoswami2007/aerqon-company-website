import {
  Search,
  PenTool,
  Code2,
  Rocket,
} from "lucide-react";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const process = [
  {
    number: "01",
    icon: Search,
    title: "Research",
    description:
      "We study real business problems before writing a single line of code.",
  },
  {
    number: "02",
    icon: PenTool,
    title: "Design",
    description:
      "Simple user experiences and scalable system architecture are planned together.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Build",
    description:
      "Modern engineering practices ensure maintainable, secure and reliable software.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch",
    description:
      "Products are continuously improved using feedback, monitoring and analytics.",
  },
];

function ProcessSection() {
  return (
    <section className="border-b border-white/10 bg-slate-950 py-32">
      <Container>
        <SectionHeading
          eyebrow="OUR PROCESS"
          title="From idea to production."
          description="Every AERQON product follows the same disciplined engineering workflow to deliver reliable software."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {process.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-violet-500/10"
              >
                <span className="text-sm font-semibold tracking-widest text-violet-300">
                  {step.number}
                </span>

                <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300 transition duration-300 group-hover:bg-violet-500 group-hover:text-white">
                  <Icon size={28} />
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default ProcessSection;