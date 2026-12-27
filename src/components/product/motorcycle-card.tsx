'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCatalogStore } from '@/stores/catalog-store';
import { attributes, cardSpecs, priceLabel } from '@/lib/catalog-display';
import type { Motorcycle } from '@/types/motorcycle';

type Props = { model: Motorcycle; priority?: boolean; onTechnical: (model: Motorcycle) => void };

export function MotorcycleCard({ model, priority, onTechnical }: Props) {
  const checked = useCatalogStore(state => state.comparedIds.includes(model.id));
  const toggle = useCatalogStore(state => state.toggleCompare);
  const detail = '/motorcycles/' + model.id;

  return (
    <article className="bike" aria-labelledby={'name-' + model.id}>
      <Link className="bike-photo" href={detail} aria-label={'Explore ' + model.name}>
        <Image src={model.image} alt={model.name}
          fill priority={priority} unoptimized />
      </Link>
      <h3 id={'name-' + model.id}>{model.name}</h3>
      <p className="bike-price">{priceLabel(model)}</p>
      <div className="bike-attributes">
        {attributes(model).map(tag => <span key={tag}>{tag}</span>)}
      </div>
      <dl>
        {cardSpecs(model).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <button className="underlink bike-tech" onClick={() => onTechnical(model)} aria-haspopup="dialog">
        Technical specifications
      </button>
      <div className="bike-actions">
        <Link className="action" href={detail}>Explore in detail</Link>
        <a className="action secondary" href="tel:+212666261296">Call Biker House</a>
      </div>
      <label className="bike-compare">
        <input className="control-box" type="checkbox" checked={checked} onChange={() => toggle(model.id)} />
        <span>Compare<span className="visually-hidden"> {model.name}</span></span>
      </label>
    </article>
  );
}
