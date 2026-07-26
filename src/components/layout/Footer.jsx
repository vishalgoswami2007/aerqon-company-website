import {
  ArrowUpRight,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../ui/Container";

const footerLinks = {
  products: [
    { label: "AERQON Trust", path: "/products" },
    { label: "AERQON Commerce", path: "/products" },
    { label: "AERQON Cloud", path: "/products" },
    { label: "AERQON Hire", path: "/products" },
  ],

  company: [
    { label: "About", path: "/about" },
    { label: "Engineering", path: "/engineering" },
    { label: "Contact", path: "/contact" },
  ],

  legal: [
    { label: "Privacy Policy", path: "/privacy-policy" },
    { label: "Terms of Use", path: "/terms-of-use" },
    { label: "Cookie Policy", path: "/cookie-policy" },
    { label: "Responsible AI", path: "/responsible-ai" },
  ],
};

function FooterLink({ label, path }) {
  return (
    <Link
      to={path}
      className="group inline-flex items-center gap-1 text-sm text-slate-400 transition duration-300 hover:text-white"
    >
      {label}

      <ArrowUpRight
        size={13}
        className="opacity-0 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
      />
    </Link>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-slate-950 border-t border-white/10">
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl"
        aria-hidden="true"
      />

      <Container>
        <div className="relative py-20">
          <div className="grid gap-14 border-b border-white/10 pb-16 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <Link
                to="/"
                className="group inline-flex items-center gap-3"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <img
                    src="/images/aerqon-logo.png"
                    alt="AERQON"
                    className="h-10 w-10 object-contain"
                  />
                </div>

                <span className="text-lg font-semibold tracking-widest text-white">
                  AERQON
                </span>
              </Link>

              <p className="mt-6 max-w-md leading-8 text-slate-400">
                AERQON builds secure, scalable and intelligent software
                products for modern businesses.
              </p>

                          <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://github.com/vishalgoswami2007"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/vishal-goswami-81422136b/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                >
                  LinkedIn
                </a>

                <a
                  href="mailto:hello@aerqon.dev"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                  aria-label="Email AERQON"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
                Products
              </h3>

              <div className="mt-6 flex flex-col gap-4">
                {footerLinks.products.map((item) => (
                  <FooterLink key={item.label} {...item} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
                Company
              </h3>

              <div className="mt-6 flex flex-col gap-4">
                {footerLinks.company.map((item) => (
                  <FooterLink key={item.label} {...item} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
                Legal
              </h3>

              <div className="mt-6 flex flex-col gap-4">
                {footerLinks.legal.map((item) => (
                  <FooterLink key={item.label} {...item} />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {currentYear} AERQON. All rights reserved.</p>

            <p>Engineering intelligence into real-world systems.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;