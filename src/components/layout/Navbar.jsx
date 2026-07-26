import { ArrowUpRight } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import navigationData from "../../data/navigationData";
import Container from "../ui/Container";

function Navbar() {
  function getNavLinkClass({ isActive }) {
    return [
      "relative text-sm font-medium transition-colors duration-300",
      "after:absolute after:left-0 after:-bottom-2 after:h-px after:w-full",
      "after:origin-left after:scale-x-0 after:bg-violet-400",
      "after:transition-transform after:duration-300",
      isActive
        ? "text-white after:scale-x-100"
        : "text-white/60 hover:text-white hover:after:scale-x-100",
    ].join(" ");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <Container>
        <nav className="flex h-20 items-center justify-between">
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="AERQON home"
          >
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/5 transition duration-300 group-hover:border-violet-400/40 group-hover:bg-violet-500/10">
              <img
                src="/images/aerqon-logo.png"
                alt="AERQON logo"
                className="h-9 w-9 object-contain transition duration-300 group-hover:scale-105"
              />
            </div>

            <span className="text-base font-semibold tracking-widest text-white">
              AERQON
            </span>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {navigationData.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={getNavLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <Link
            to="/contact"
            className="group hidden items-center gap-2 rounded-full bg-gradient-200 from-violet-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-900/50 sm:inline-flex"
          >
            Start a conversation

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </nav>
      </Container>
    </header>
  );
}

export default Navbar;