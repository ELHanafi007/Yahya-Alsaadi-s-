import { notFound, redirect } from 'next/navigation';
import { cars, fullName } from '@/data/cars';
import { Detail } from '@/components/vehicles';

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => cars.map(({ slug }) => ({ slug }));
async function lookup({ params }: Props) {
  const { slug } = await params;
  if (['patrol-platinum-2026', 'leopard-7', 'land-cruiser-gxr-full'].includes(slug)) redirect('/models');
  return cars.find((car) => car.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const car = await lookup(props);
  return { title: fullName(car) };
}
export default async function CarPage(props: Props) {
  return <Detail car={await lookup(props)} />;
}
