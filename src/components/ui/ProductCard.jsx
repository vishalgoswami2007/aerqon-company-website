import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function ProductCard({ product }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/0.025 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/0.045 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm text-white/40">
          {product.category}
        </p>

        <StatusBadge>{product.status}</StatusBadge>
      </div>

      <h3 className="mt-10 text-2xl font-semibold tracking-[-0.03em] text-white">
        {product.name}
      </h3>

      <p className="mt-4 flex-1 leading-7 text-white/50">
        {product.description}
      </p>

      <Link
        to={product.path}
        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white"
      >
        Explore product

        <ArrowUpRight
          size={17}
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </Link>
    </article>
  );
}

export default ProductCard;