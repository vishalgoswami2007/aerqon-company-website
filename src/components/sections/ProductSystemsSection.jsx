import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const products = [
  {
    name: "AERQON Trust",
    category: "Enterprise AI",
    description:
      "Secure AI platform with governance, permissions and enterprise-grade compliance.",
    status: "Building",
  },
  {
    name: "AERQON Commerce",
    category: "Business Operations",
    description:
      "Connect sales, inventory, finance and customer operations into one intelligent workspace.",
    status: "Research",
  },
  {
    name: "AERQON Cloud",
    category: "Developer Infrastructure",
    description:
      "Deployment, monitoring and cloud management built for modern engineering teams.",
    status: "Architecture",
  },
  {
    name: "AERQON Hire",
    category: "Recruitment Technology",
    description:
      "AI-powered hiring platform for screening, evaluation and recruitment workflows.",
    status: "Planning",
  },
];

function ProductSystemsSection() {
  return (
    <section className="border-b border-white/10 bg-slate-950 py-32">
      <Container>
        <SectionHeading
          eyebrow="PRODUCT ECOSYSTEM"
          title="Four products. One engineering vision."
          description="Every AERQON product solves a different business challenge while sharing the same design language, security standards and engineering principles."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {products.map((product) => (
            <Link
              key={product.name}
              to="/products"
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-violet-500/10"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-violet-300">
                  {product.category}
                </span>

                <ArrowUpRight
                  size={20}
                  className="text-slate-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                />
              </div>

              <h3 className="mt-8 text-3xl font-semibold text-white">
                {product.name}
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                {product.description}
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-sm text-slate-500">
                  Current Stage
                </span>

                <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300">
                  {product.status}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ProductSystemsSection;