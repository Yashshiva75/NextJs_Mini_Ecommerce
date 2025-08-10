// app/products/[id]/page.js
import ProductDetails from '../../components/product/ProductDetails';
import productsData from '../../components/data/products.json';
import { notFound } from 'next/navigation';

// ✅ Static params for dynamic route generation
export async function generateStaticParams() {
  return productsData.map((product) => ({
    id: product.id.toString(),
  }));
}


export async function generateMetadata({ params }) {
  const { id } = await params; // ✅ Await params
  const productId = parseInt(id);

  const product = productsData.find((p) => p.id === productId);

  if (!product) {
    return {
      title: 'Product Not Found - TechStore',
    };
  }

  return {
    title: `${product.name} - TechStore`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

// ✅ Main Product Page Component
export default async function ProductPage({ params }) {
  const { id } = await params; // ✅ Await params
  const productId = parseInt(id);

  const product = productsData.find((p) => p.id === productId);

  if (!product) {
    notFound();
  }

  return <ProductDetails product={product} />}
