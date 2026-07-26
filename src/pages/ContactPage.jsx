import Container from "../components/ui/Container";

function ContactPage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 py-20 sm:py-24">
      {/* Background glows */}
      <div
        className="pointer-events-none absolute left-0 top-24 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl"
        aria-hidden="true"
      />

      <Container>
        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-300">
              Contact
            </p>

            <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Start a conversation with{" "}
              <span className="bg-gradient-to from-violet-300 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                AERQON.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              Connect regarding product development, engineering discussions,
              future collaboration or opportunities to build meaningful
              software together.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="mailto:hello@aerqon.dev"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to from-violet-500 to-indigo-500 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-violet-950/40 transition duration-300 hover:-translate-y-1 hover:from-violet-400 hover:to-indigo-400"
              >
                Send an email
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/vishal-goswami-81422136b/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10"
              >
                View LinkedIn
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-2xl font-semibold text-white">24h</p>
                <p className="mt-2 text-sm text-slate-500">
                  Typical response
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-2xl font-semibold text-white">India</p>
                <p className="mt-2 text-sm text-slate-500">Current location</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-2xl font-semibold text-white">Remote</p>
                <p className="mt-2 text-sm text-slate-500">Open worldwide</p>
              </div>
            </div>
          </div>

          {/* Right Contact Card */}
          <div className="relative">
            <div
              className="pointer-events-none absolute inset-8 rounded-full bg-violet-500/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative rounded-3xl border border-white/10 bg-slate-900/80 p-7 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-9">
              <div className="border-b border-white/10 pb-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-violet-300">
                  Get in touch
                </p>

                <h2 className="mt-4 text-3xl font-semibold text-white">
                  Let’s discuss what comes next.
                </h2>

                <p className="mt-4 leading-7 text-slate-400">
                  Choose the most convenient way to connect. Direct messages
                  regarding development, collaboration and engineering are
                  welcome.
                </p>
              </div>

              <div className="mt-7 space-y-4">
                <a
                  href="mailto:hello@aerqon.dev"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-lg text-violet-300">
                      ✉
                    </div>

                    <div>
                      <p className="text-sm text-slate-500">Email</p>
                      <p className="mt-1 font-medium text-white">
                        aerqonbusiness@gmail.com
                      </p>
                    </div>
                  </div>

                  <span className="text-slate-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300">
                    ↗
                  </span>
                </a>

                <a
                  href="https://www.linkedin.com/in/vishal-goswami-81422136b/"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-sm font-bold text-violet-300">
                      in
                    </div>

                    <div>
                      <p className="text-sm text-slate-500">LinkedIn</p>
                      <p className="mt-1 font-medium text-white">
                        Vishal Goswami
                      </p>
                    </div>
                  </div>

                  <span className="text-slate-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300">
                    ↗
                  </span>
                </a>

                <a
                  href="https://github.com/vishalgoswami2007"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-sm font-bold text-violet-300">
                      GH
                    </div>

                    <div>
                      <p className="text-sm text-slate-500">GitHub</p>
                      <p className="mt-1 font-medium text-white">
                        vishalgoswami2007
                      </p>
                    </div>
                  </div>

                  <span className="text-slate-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300">
                    ↗
                  </span>
                </a>
              </div>

              <div className="mt-7 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-5">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />

                  <p className="text-sm font-medium text-emerald-300">
                    Available for meaningful conversations
                  </p>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Product ideas, MERN development, AI integrations and future
                  collaboration opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ContactPage;