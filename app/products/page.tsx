import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import ScrollRail from "@/components/ScrollRail";

export default function ProductsPage() {
  return (
    <>
      <Nav />
      <ScrollRail />
      <main className="pt-32 md:pt-40">
        <section className="pb-24 md:pb-32">
          <div className="max-w-content mx-auto px-6 md:px-10">
            <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tight text-white">
              Our Products
            </h1>
            <p className="mt-6 text-lg text-white max-w-2xl">
              Discover the innovative tools, platforms, and systems we've engineered to solve complex challenges and drive growth.
            </p>

            <div className="mt-16 grid md:grid-cols-2 gap-8">
              {products.map((product, i) => (
                <ProductCard key={product.slug} product={product} index={i} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}