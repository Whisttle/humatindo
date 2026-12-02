import StoryProducts from '../../components/story/StoryProducts';

export const metadata = { title: 'Products — Humatindo' };

// One products page for every screen size, so phone and tablet get the same crop filter
// and the same product links (/products/<slug>) as desktop.
export default function Page() {
  return <StoryProducts />;
}
