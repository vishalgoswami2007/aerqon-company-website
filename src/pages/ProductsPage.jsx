import productsData from "../data/productsData";
import Container from "../components/ui/Container";
import ProductCard from "../components/ui/ProductCard";
import SectionHeading from "../components/ui/SectionHeading";

function ProductsPage() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="AERQON products"
          title="Intelligent systems for modern organisations."
          description="Explore the products currently being researched, designed and developed by AERQON."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {productsData.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ProductsPage;