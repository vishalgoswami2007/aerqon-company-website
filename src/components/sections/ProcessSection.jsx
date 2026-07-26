import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

function ProcessSection() {
  const steps = [
    ["Identify", "Understand a real and valuable problem."],
    ["Design", "Plan the experience, data and system architecture."],
    ["Build", "Develop secure and production-ready software."],
    ["Improve", "Measure results and continuously strengthen the product."],
  ];

  return (
    <section className="border-b border-white/10 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our process"
          title="From complex problem to reliable product."
          description="Every AERQON system follows a clear product and engineering process."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], index) => (
            <article
              key={title}
              className="rounded-2xl border border-white/10 p-6"
            >
              <p className="text-sm font-semibold text-violet-300">
                0{index + 1}
              </p>

              <h3 className="mt-10 text-xl font-semibold text-white">
                {title}
              </h3>

              <p className="mt-3 leading-7 text-white/45">
                {text}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ProcessSection;