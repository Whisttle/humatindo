import { notFound } from 'next/navigation';
import ProductDetail from '../../../components/story/ProductDetail';

const KEYS = ['kasimulan', 'microhumic', 'silikamino', 'calsilik', 'calshumat', 'samhumat', 'silikamat', 'borohumic', 'terahumic'];

export function generateStaticParams() {
  return KEYS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: (slug || '').toUpperCase() + ' — Humatindo' };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!KEYS.includes(slug)) notFound();
  return <ProductDetail key={slug} product={slug} />;
}
