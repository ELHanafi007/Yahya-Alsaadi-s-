import { motorcycles } from '@/data/motorcycles';
import Link from 'next/link';
import { CatalogClient } from '@/components/catalog/catalog-client';

export function ModelOverview() {
  return <main id="top">
    <section className="overview-header page-grid">
      <div className="breadcrumb"><Link href="#top">← <span>All models</span></Link><span className="crumb-slash">/</span><span>Model overview</span></div>
      <div className="overview-intro"><div className="overview-copy"><span className="section-kicker">BIKER HOUSE / TÉTOUAN</span><h1>Find your<br /><em>machine.</em></h1><p>Browse the bikes featured by Biker House.</p></div><div className="overview-aside"><span className="overline">MOTORCYCLES & SCOOTERS</span><p>Adventure, sport, road and city rides.<br />Explore the models or ask about availability.</p><a className="dark-button saved-button" href="https://www.instagram.com/biker_housee/" target="_blank" rel="noreferrer">Contact Biker House <span>↗</span></a></div></div>
      <div className="overview-stats"><div><b>{motorcycles.length}</b><span>FEATURED MODELS</span></div><div><b>{new Set(motorcycles.map(model => model.brand)).size}</b><span>BRANDS</span></div><div><b>DH</b><span>MOROCCAN PRICES</span></div><div className="scroll-cue"><span>SCROLL TO EXPLORE</span><b>↓</b></div></div>
    </section>
    <CatalogClient />
    <section className="principles page-grid" id="principles"><div className="principles-mark">02</div><div><span className="section-kicker">THE BIKER HOUSE RANGE</span><h2>Choose your<br /><em>kind of ride.</em></h2><p>From city scooters to long distance adventure bikes, compare published specifications and contact Biker House for the latest local stock and prices.</p><Link href="/stories" className="text-link">Visit Biker House Tétouan <span>↘</span></Link></div><div className="principles-stamp">B<br />H</div></section>
    <section className="journal-strip page-grid" id="journal"><div><span className="section-kicker">BIKER HOUSE / TÉTOUAN</span><h2>See a model<br /><em>you like?</em></h2></div><Link href="/stories" className="journal-link"><span>Contact the showroom</span><b>↗</b></Link></section>
    <footer className="site-footer"><span>BIKER HOUSE — TÉTOUAN</span><span>VOGE / BENELLI / AUSTIN</span><Link href="#top">Back to top ↑</Link></footer>
  </main>;
}
