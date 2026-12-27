import { PhotoViewer } from './photo-viewer';
import Image from 'next/image';
import Link from 'next/link';
import type { Motorcycle } from '@/types/motorcycle';
import '@/components/catalog/tokens.css';
import './showroom.css';

export function StudioHero({ model, home = false }: { model: Motorcycle; home?: boolean }) {
  const title = model.name.slice(model.brand.length).trim();
  return <section className="studio-hero">
    <div className="studio-top"><Link href="/models">{home ? 'Biker House Tétouan' : '← Model collection'}</Link><span>{model.type}</span></div>
    <div className="studio-stage">
      <div className="studio-copy"><p className="studio-brand">{model.brand}</p><h1>{title}<span>.</span></h1>
        <p className="studio-price">{model.priceMad ? model.price : 'Price on request'}</p>
        <div className="studio-actions">{home ? <><Link className="action" href={'/motorcycles/' + model.id}>Explore this model ↗</Link><Link href="/models">All models →</Link></> : <><a className="action" href={model.instagramUrl}>Ask Biker House ↗</a><a href="#technical">Specifications ↓</a></>}</div>
      </div>
      <div className="studio-photo"><Image src={model.image} alt={model.name} width={1024} height={690} priority unoptimized />{!home && <PhotoViewer key={model.id} name={model.name} src={model.image} />}</div>
    </div>
    <dl className="studio-metrics">{[['Displacement',model.displacementCc ? model.displacementCc + ' cc' : '—'],['Maximum power',model.power.split(' at ')[0]],['Transmission',model.transmission]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </section>;
}

export function StudioModels({ models, title }: { models: Motorcycle[]; title: string }) {
  return <section className="studio-range"><div className="studio-heading"><h2>{title}</h2><Link href="/models">All models →</Link></div>
    <div className="studio-cards">{models.map(model=><Link key={model.id} href={'/motorcycles/' + model.id}><Image src={model.image} alt="" width={460} height={255} unoptimized /><small>{model.type}</small><h3>{model.name}</h3><p>{model.price} <span aria-hidden="true">↗</span></p></Link>)}</div>
  </section>;
}

export function StudioFooter() {
  return <footer className="studio-footer"><div><h2>Biker House Tétouan</h2><p>Tétouan</p></div><Link href="/stories">Visit the showroom ↗</Link><Link href="/contact">Contact the team →</Link></footer>;
}
