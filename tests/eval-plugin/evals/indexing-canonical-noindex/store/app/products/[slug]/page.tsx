import type { Metadata } from "next";
import { notFound } from "next/navigation";
import products from "../../../content/products.json";

type Product = {
  slug: string;
  name: string;
  description: string;
  image: string;
  colors: string[];
  price: number;
  currency: string;
  inStock: boolean;
};

const SITE = "https://www.your-site.com";

function findProduct(slug: string): Product | undefined {
  return (products as Product[]).find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { color?: string };
}): Promise<Metadata> {
  const product = findProduct(params.slug);
  if (!product) return {};
  const color = searchParams.color;
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `${SITE}/products/${product.slug}?color=${product.colors[0]}` },
    robots: color ? { index: false, follow: true } : undefined,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = findProduct(params.slug);
  if (!product) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${SITE}${product.image}`,
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} />
      <p>{product.description}</p>
      <p>
        {product.price} {product.currency} · {product.inStock ? "In stock" : "Out of stock"}
      </p>
    </main>
  );
}
