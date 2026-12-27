'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';

const views = [
  { frame: 1, title: 'Mountain overlook', alt: 'VOGE 625DSX at a mountain overlook' },
  { frame: 4, title: 'On the road', alt: 'VOGE 625DSX on the mountain road' },
  { frame: 10, title: 'Design detail', alt: 'VOGE 625DSX detail' },
];

export function ShowroomPortrait() {
  const [active, setActive] = useState(0);
  const shot = views[active];
  const root = '/motorcycles/gallery/voge-625dsx-ed';
  const imageRef = useRef<HTMLDivElement>(null);
  const source = root + shot.frame;
  const srcSet = source + '-sm.webp 640w, ' + source + '.webp 1575w';
  const sizes = '(max-width: 750px) 100vw, 67vw';
  return <section className="portrait" aria-labelledby="showroom-title">
    <div className="portrait-stage">
      <div className="portrait-image" key={shot.frame} ref={imageRef} onPointerMove={event => {
        const image = imageRef.current;
        if (!image || event.pointerType !== 'mouse' || active === 2) return;
        const bounds = image.getBoundingClientRect();
        image.style.setProperty('--light-x', (event.clientX - bounds.left) + 'px');
        image.style.setProperty('--light-y', (event.clientY - bounds.top) + 'px');
      }}>
        <img src={source + '.webp'} srcSet={srcSet} sizes={sizes} width={1575} height={1050} alt={shot.alt} fetchPriority={active === 0 ? 'high' : 'auto'}/>
        {active < 2 && <img className="studio-light" aria-hidden="true" src={source + '.webp'} srcSet={srcSet} sizes={sizes} width={1575} height={1050} alt=""/>}
      </div>
      <div className="portrait-copy">
        <p className="room-kicker"><i/>Tétouan</p>
        <h1 id="showroom-title">Showroom<span>.</span></h1>
        <div className="nameplate"><span>VOGE</span><strong dir="ltr">625DSX</strong></div>
        <div className="portrait-actions"><Link href="/motorcycles/voge-625dsx">Explore this model <b aria-hidden="true">↗</b></Link><a href="#visit">Plan your visit <b aria-hidden="true">↓</b></a></div>
      </div>
    </div>
    <div className="view-dock"><div className="view-meter" aria-hidden="true"><b>0{active+1}</b> / 03</div>
      <div className="view-switch" role="group" aria-label="Motorcycle views">{views.map((view,i)=><button key={view.frame} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}><img src={root+view.frame+'-thumb.webp'} width={60} height={40} alt=""/><span>{view.title}</span></button>)}</div>
      <a className="details-jump" href="#details" aria-label="Explore the details">↓</a>
    </div>
  </section>;
}
