'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { cars, fullName, photo, vehicleName, showroom, type Car } from '@/data/cars';
import { useText } from './navigation/language';
import { Gallery } from './product/gallery';

type Text = ReturnType<typeof useText>;

function price(car: Car, t: Text) {
  if (car.price === null) return t('Price on request', 'السعر عند الطلب', 'Prix sur demande');
  const amount = car.price.toLocaleString('en-US');
  return t('OMR ' + amount, amount + ' ر.ع.', amount + ' OMR');
}

const featured = cars.slice(0, 3);

export function Hero() {
  const [index, setIndex] = useState(0);
  const touch = useRef<number | null>(null);
  const car = featured[index];
  const t = useText();
  const step = (by: number) => setIndex((i) => (i + by + featured.length) % featured.length);
  return (
    <section
      className="hero"
      tabIndex={0}
      aria-label={t('Featured cars', 'سيارات مختارة', 'Sélection')}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 65) step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div key={car.slug} className="cover-car">
        <img src={photo(car.photos[0])} alt={vehicleName(car)} fetchPriority="high" />
      </div>
      <div className="headline" aria-live="polite">
        <div key={car.slug}>
          <p className="eyebrow" dir="ltr">
            {car.make} <span>/</span> {car.trim} <span>/</span> {car.year}
          </p>
          <h1 className={car.model.length > 10 ? 'long' : ''} dir="ltr">
            {car.model}
          </h1>
          <p className="price">
            {price(car, t)}
          </p>
        </div>
        <Link className="button light" href={'/cars/' + car.slug}>
          {t('View vehicle', 'تفاصيل السيارة', 'Voir le véhicule')} <span>↗</span>
        </Link>
      </div>
      <div className="hero-foot" dir="ltr">
        <div className="feature-tabs">
          {featured.map((item, i) => (
            <button key={item.slug} aria-label={fullName(item)} aria-pressed={index === i} onClick={() => setIndex(i)} />
          ))}
        </div>
        <Link href="/stories">
          <svg
            width="17"
            height="19"
            viewBox="0 0 20 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M18 9c0 5-8 13-8 13S2 14 2 9a8 8 0 0 1 16 0Z" />
            <circle cx="10" cy="9" r="3" />
          </svg>
          {t('Al Musannah, Oman', 'المصنعة، عُمان', 'Al Musannah, Oman')}
        </Link>
      </div>
    </section>
  );
}

function bodyStyle(type: Car['type'], t: Text) {
  return {
    SUV: t('SUV', 'رياضية متعددة الاستخدامات', 'SUV'),
    Sedan: t('Sedan', 'سيدان', 'Berline'),
    Pickup: t('Pickup', 'بيك أب', 'Pick-up'),
  }[type];
}

function specs(car: Car, t: Text) {
  return [
    [t('Model year', 'سنة الموديل', 'Année'), String(car.year)],
    [t('Trim', 'الفئة', 'Finition'), car.trim],
    [t('Body style', 'الهيكل', 'Carrosserie'), bodyStyle(car.type, t)],
    [t('Engine', 'المحرك', 'Moteur'), car.engine],
    ...(car.fuel ? [[t('Fuel', 'الوقود', 'Carburant'), t(...car.fuel)]] : []),
    ...(car.power ? [[t('Power', 'القوة', 'Puissance'), car.power + t(' hp',' حصان',' ch')]] : []),
    ...(car.torque ? [[t('Torque', 'عزم الدوران', 'Couple'), car.torque + t(' Nm',' نيوتن متر',' Nm')]] : []),
    ...(car.gearbox ? [[t('Transmission','ناقل الحركة','Boîte'),
      car.gearbox === 'auto' ? t('Automatic','أوتوماتيكي','Automatique') :
      car.gearbox === 'E-CVT' ? car.gearbox :
      t(car.gearbox + '-speed automatic', 'أوتوماتيكي · ' + car.gearbox + ' سرعات', 'Automatique à ' + car.gearbox + ' rapports')]] : []),
    ...(car.drive ? [[t('Drive', 'نظام الدفع', 'Transmission'),
      car.drive === '4WD' ? t('4WD','رباعي','4×4') : t('Front-wheel drive','أمامي','Traction avant')]] : []),
    ...(car.seats ? [[t('Seats','المقاعد','Places'), String(car.seats)]] : []),
    ...(car.tank ? [[t('Fuel tank','سعة الخزان','Réservoir'), car.tank + t(' L',' لتر',' l')]] : []),
    ...(car.wheels ? [[t('Wheels','الجنوط','Jantes'), car.wheels + t('″',' بوصة',' pouces')]] : []),
    [t('Equipment','التجهيزات','Équipements'), t(...car.equipment)],
  ];
}

function Card({ car }: { car: Car }) {
  const t = useText();
  return (
    <Link className="card" href={'/cars/' + car.slug}>
      <img src={'/alsaadi/mobile/' + car.photos[0] + '.webp'} loading="lazy"  className={car.source.includes('/reel/') ? 'reel-cover' : undefined} alt="" />
      <div>
        <p dir="ltr">
          {car.year}　·　{car.trim}
        </p>
        <h3>
          <bdi>{vehicleName(car)}</bdi> <span>↗</span>
        </h3>
        <p className="amount">
          {price(car, t)}
        </p>
      </div>
      <small>{t('View details', 'عرض التفاصيل', 'Voir les détails')}</small>
    </Link>
  );
}

export function Collection({ home = false }: { home?: boolean }) {
  const t = useText();
  const [filter, setFilter] = useState('all');
  useEffect(() => {
    if (home) return;
    const type = new URLSearchParams(window.location.search).get('type');
    if (type && cars.some(car => car.type === type)) setFilter(type);
  }, [home]);
  const [pair, setPair] = useState<[Car, Car]>([cars[0], cars[1]]);
  const comparing = useRef<HTMLDialogElement>(null);
  const heading = t('The collection', 'مجموعة السيارات', 'La collection');
  const compare = t('Compare vehicles', 'قارن السيارات', 'Comparer');
  return (
    <section className="wrap collection">
      <div className="section-title">
        {home ? <h2>{heading}</h2> : <h1>{heading}</h1>}
        {home ? (
          <Link href="/models">{t('View all cars', 'جميع السيارات', 'Tous les véhicules')} ↗</Link>
        ) : (
          <button onClick={() => comparing.current?.showModal()}>{compare} ⇄</button>
        )}
      </div>
      {!home && (
        <div className="filters">
          {[
            ['all', t('All', 'الكل', 'Tous')],
            ['SUV', 'SUV'],
            ['Sedan', t('Sedan', 'سيدان', 'Berline')],
            ['Pickup', t('Pickup', 'بيك أب', 'Pick-up')],
          ].map(([id, label]) => (
            <button key={id} onClick={() => setFilter(id)} aria-pressed={filter === id}>
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="cards">
        {cars
          .slice(0, home ? 3 : cars.length)
          .filter((car) => filter === 'all' || car.type === filter)
          .map((car) => (
            <Card key={car.slug} car={car} />
          ))}
      </div>
      <p className="note">
        {t(
          'Photos from Yahya Alsaadi Cars. Please confirm prices and availability before visiting.',
          'الصور من معرض يحيى السعدي للسيارات. تواصل مع المعرض لتأكيد السعر والتوفر.',
          'Photos du showroom Yahya Alsaadi. Confirmez le prix et la disponibilité auprès du showroom.',
        )}
      </p>
      <dialog className="compare" ref={comparing}>
        <header>
          <h3>{compare}</h3>
          <button onClick={() => comparing.current?.close()}>{t('Close', 'إغلاق', 'Fermer')} ×</button>
        </header>
        <div>
          {pair.map((car, i) => (
            <section key={i}>
              <select
                value={car.slug}
                aria-label={compare + ' ' + (i + 1)}
                onChange={(e) => {
                  const next = cars.find((item) => item.slug === e.target.value)!;
                  setPair(i === 0 ? [next, pair[1]] : [pair[0], next]);
                }}
              >
                {cars.map((c) => (
                  <option key={c.slug} value={c.slug} disabled={c === pair[1 - i]}>
                    {fullName(c)}
                  </option>
                ))}
              </select>
              <img src={'/alsaadi/mobile/' + car.photos[0] + '.webp'} alt="" />
              <strong>{price(car, t)}</strong>
              <Specs car={car} withCar={pair[1-i]} />
            </section>
          ))}
        </div>
      </dialog>
    </section>
  );
}

function Specs({ car, withCar }: { car: Car; withCar?: Car }) {
  const t = useText();
  const rows = specs(car, t);
  const available = Object.fromEntries(rows);
  const compareKeys = withCar && new Set([...rows, ...specs(withCar, t)].map(([key]) => key));
  const ordered = compareKeys ? Array.from(compareKeys).sort().map(key => [key, available[key] ?? '—']) : rows;
  return (
    <dl>
      {ordered.map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd dir="auto">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Detail({ car }: { car: Car }) {
  const t = useText();
  const name = fullName(car);

  const message = t(
    'Hello, could you confirm the price and availability of the ' + name + '?',
    'السلام عليكم، ممكن تأكيد السعر والتوفر لسيارة ' + name + '؟',
    'Bonjour, puis-je voir le véhicule ' + name + ' au showroom ?',
  );
  const slides = car.photos.map((i) => {
    const src = photo(i);
    return {
      src,
      small: '/alsaadi/mobile/' + i + '.webp',
      thumb: '/alsaadi/thumb/' + i + '.webp',
      label: car.source.includes('/reel/')
        ? t('Showroom video still', 'لقطة من فيديو المعرض', 'Image de la vidéo du showroom')
        : t('Showroom photo', 'صورة من المعرض', 'Photo du showroom'),
    };
  });
  return (
    <main className="wrap detail">
      <Link href="/models">← {t('All vehicles', 'جميع السيارات', 'Tous les véhicules')}</Link>
      <section className="intro">
        <div>
          <p className="eyebrow" dir="ltr">
            {car.make} / {car.trim} / {car.year}
          </p>
          <h1 dir="ltr">{car.model}</h1>
          <p className="price">
            {price(car, t)}
          </p>
          <div className="quick-specs">
            <span><bdi dir="ltr">{car.engine}</bdi></span>
            {car.power && <span>{car.power + t(' hp', ' حصان', ' ch')}</span>}
            {car.drive && <span><bdi dir="ltr">{car.drive}</bdi></span>}
            {car.fuel && <span>{t(...car.fuel)}</span>}
          </div>
          <a
            className="button"
            target="_blank"
            rel="noreferrer"
            href={showroom.whatsapp + '?text=' + encodeURIComponent(message)}
          >
            {t('Enquire on WhatsApp', 'استفسر عبر واتساب', 'Contacter via WhatsApp')} ↗
          </a>
        </div>
        <Gallery key={car.slug} name={name} slides={slides} />
      </section>
      <div className="details-grid">
        <section>
          <h2>{t('Specifications', 'المواصفات', 'Caractéristiques')}</h2>
          <Specs car={car} />
        </section>
        <section>
          <h2>{t('Showroom offer','عرض المعرض','Offre du showroom')}</h2>
          <p>{t(...car.highlight)}</p>
          <p className="note">
            {t(
              'Confirm equipment, price and availability before visiting.',
              'تواصل مع فريق المبيعات لتأكيد التجهيزات والسعر والتوفر قبل زيارتك.',
              'Confirmez les équipements, le prix et la disponibilité avant votre visite.',
            )}
          </p>
          <a className="line-link" href={car.source} target="_blank" rel="noreferrer">
            {t('Original Instagram post','الإعلان الأصلي على إنستغرام','Annonce sur Instagram')} ↗
          </a>
          <Link className="line-link" href="/stories">
            {t('Visit the showroom', 'زيارة المعرض', 'Visiter le showroom')} ↗
          </Link>
        </section>
      </div>
    </main>
  );
}
