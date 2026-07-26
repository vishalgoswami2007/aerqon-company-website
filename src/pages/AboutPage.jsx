import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

function AboutPage() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Company"
          title="AERQON is an independent software product company."
          description="We are building secure, intelligent and scalable software systems for businesses, developers and modern teams."
        />
      </Container>
    </section>
  );
}

export default AboutPage;