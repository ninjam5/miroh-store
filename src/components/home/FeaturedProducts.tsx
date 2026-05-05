import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { FEATURED_COUNT } from "@/lib/constants";
import ProductCard from "@/components/products/ProductCard";
import GradientText from "@/components/ui/GradientText";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default async function FeaturedProducts() {
  let products = null;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(FEATURED_COUNT);

    if (!error && data && data.length > 0) {
      products = data;
    }
  } catch {
    // Supabase not configured — show fallback
  }

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <div className="text-center mb-12">
            <GradientText as="h2" className="text-3xl sm:text-4xl font-heading font-bold">
              Featured Products
            </GradientText>
            <p className="mt-3 text-white/50">
              Handpicked essentials for your wardrobe
            </p>
          </div>
        </AnimatedSection>

        {products ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product, i) => (
                <AnimatedSection key={product.id} delay={i * 0.1}>
                  <ProductCard product={product} />
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection className="text-center mt-10">
              <Link
                href="/products"
                className="text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors"
              >
                View All Products &rarr;
              </Link>
            </AnimatedSection>
          </>
        ) : (
          <AnimatedSection>
            <div className="glass p-12 text-center">
              <p className="text-white/50 mb-4">
                Connect your Supabase database to see products here.
              </p>
              <p className="text-xs text-white/30">
                Run the migration in supabase/migrations/001_initial_schema.sql
              </p>
            </div>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}
