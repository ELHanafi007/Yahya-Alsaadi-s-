import Link from 'next/link';
import type { Motorcycle } from '@/types/motorcycle';
import { StudioHero, StudioModels, StudioFooter } from './showroom';
import { Gallery, type Slide } from './gallery';
import { features } from '@/data/product-features';
import galleryData from '@/data/product-gallery.json';
import './product-story.css';

export function ModelDetail({ model, related }: { model: Motorcycle; related: Motorcycle[] }) {
  const feature = features[model.id];
  const photos = (galleryData as Record<string, Slide[]>)[model.id] ?? [];
  const slides = [{src:model.image,small:model.image,thumb:model.image,label:'Model photograph'}, ...photos];
  const flagship = model.id === 'voge-625dsx';
  const photograph = photos.find(p=>p.label==='Mountain overlook');
  const groups: [string, [string,string][]][] = [
    ['Engine and transmission',[['Engine',model.engine],['Displacement',model.displacementCc ? model.displacementCc + ' cc' : '—'],['Maximum power',model.power],['Maximum torque',model.torque],['Transmission',model.transmission]]],
    ['Chassis and equipment',Object.entries(feature.details)],
    ['Size and capacity',[['Weight',model.weight],['Seat height',model.seatHeight],['Fuel tank',model.tank]]],
  ];
  return <main className="catalogue showroom product-story" id="overview">
    {flagship && photograph ? <header className="flagship">
      <div className="flagship-art"><img src={photograph.src} srcSet={photograph.small+' 640w, '+photograph.src+' 1600w'} sizes="100vw" fetchPriority="high" alt="VOGE 625DSX on a mountain overlook" /></div>
      <div className="flagship-title"><Link href="/models">← Model collection</Link><h1>{model.name}<span>.</span></h1><p>{model.price}</p><Link className="action" href="/contact">Ask the showroom ↗</Link></div>
      <dl className="studio-metrics">{[['Displacement',model.displacementCc+' cc'],['Maximum power',model.power.split(' at ')[0]],['Maximum torque',model.torque.split(' at ')[0]]].map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
    </header>:<StudioHero model={model}/>}
    <nav className="product-sections" aria-label="Product sections"><strong>{model.name}</strong><a href="#highlights">Highlights</a>{photos.length>0 && <a href="#gallery">Gallery</a>}<a href="#technical">Specifications</a></nav>
    <section className="product-highlight" id="highlights"><div><h2>{feature.title}</h2><p>{feature.body}</p></div>
      <dl>{Object.entries(feature.details).slice(0,2).map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
    </section>
    {flagship && <section className="engineering-spread" aria-label="Design and technology">{[['Front brake assembly','At the front axle','Twin 298 mm wave discs work with four-piston radial calipers.'],['Instrument display','From the saddle','Turn guidance and tyre-pressure information share the display. Backlit switches keep the controls legible after dark.']].map(([label,title,body])=>{
      const photo=photos.find(p=>p.label===label);return photo && <article key={label}><img src={photo.small} loading="lazy" alt={label+' on the 625DSX'}/><h3>{title}</h3><p>{body}</p></article>;
    })}</section>}
    {photos.length>0 && <Gallery key={model.id} name={model.name} slides={slides}/>}
    <section className="studio-technical" id="technical"><div><h2>Technical specifications</h2><p>{model.priceNote}</p><a href={model.sourceUrl}>Technical information ↗</a> <a href={model.listingUrl}>Biker House on Instagram ↗</a></div>
      <div>{groups.map(([title,rows],i)=><details key={title} open={i===0}><summary>{title}</summary><dl>{rows.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></details>)}</div></section>
    <StudioModels models={related} title="More to explore"/><StudioFooter/>
  </main>;
}
