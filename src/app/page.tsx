import { Collection, Hero } from '@/components/vehicles';
import { Showroom } from '@/components/dealer';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Collection home />
      <Showroom home />
    </main>
  );
}
