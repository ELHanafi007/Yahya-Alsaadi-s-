'use client';

import Link from 'next/link';
import { showroom } from '@/data/cars';
import { useText } from './navigation/language';

export function ContactInfo({ visitOnly = false }: { visitOnly?: boolean } = {}) {
  const t = useText();
  return (
    <div className="contact-info">
      {!visitOnly && (
        <section>
          <h3>{t('Sales team', 'فريق المبيعات', 'Service commercial')}</h3>
          {showroom.phones.map((number) => (
            <a key={number} dir="ltr" href={'tel:' + number.replaceAll(' ', '')}>
              {number}
            </a>
          ))}
          <a dir="ltr" href={showroom.instagram}>{showroom.handle}</a>
          <a className="button" href={showroom.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp ↗
          </a>
        </section>
      )}
      <section>
        <h3>{t('Viewing appointments', 'مواعيد المعاينة', 'Rendez-vous')}</h3>
        <p>{t('Call to agree a time before visiting.', 'اتصل بنا لتنسيق موعد المعاينة قبل زيارتك.', 'Appelez-nous pour convenir d’une heure de visite.')}</p>
        <a className="line-link" href="tel:+96890200004" dir="ltr">{showroom.phones[0]} ↗</a>
      </section>
      <section>
        <h3>{t('Find us', 'موقعنا', 'Adresse')}</h3>
        <p>{t('Al Musannah, South Al Batinah', 'المصنعة، جنوب الباطنة', 'Al Musannah, Al Batinah Sud')}</p>
        <p>{t('Oman', 'عُمان', 'Oman')}</p>
        <a className="line-link" href={showroom.maps} target="_blank" rel="noreferrer">
          {t('Google Maps', 'خرائط جوجل', 'Google Maps')} ↗
        </a>
      </section>
    </div>
  );
}

export function Showroom({ home = false }: { home?: boolean }) {
  const t = useText();
  const title = t('Visit the showroom', 'زيارة المعرض', 'Visiter le showroom');
  const name = t('Yahya Alsaadi Cars', 'معرض يحيى السعدي للسيارات', 'Yahya Alsaadi Cars');
  const address = t(
    'Al Musannah, South Al Batinah · Oman',
    'المصنعة، جنوب الباطنة · عُمان',
    'Al Musannah, Al Batinah Sud · Oman',
  );
  return (
    <>
      <section className="visit">
        <div>
          <p className="eyebrow">{name}</p>
          {home ? <h2>{title}</h2> : <h1>{title}</h1>}
          <p>{address}</p>
          {home ? (
            <Link className="button light" href="/stories">
              {t('Plan a visit', 'خطط لزيارتك', 'Préparer ma visite')} ↗
            </Link>
          ) : (
            <a className="button light" href={showroom.maps} target="_blank" rel="noreferrer">
              {t('Open Google Maps', 'افتح خرائط جوجل', 'Ouvrir Google Maps')} ↗
            </a>
          )}
        </div>
        <div className="portraits">
          {['unit-4', 'vx-0', 'camry-1'].map((file) => (
            <img
              key={file}
              loading={home ? 'lazy' : 'eager'}
              src={'/alsaadi/' + file + '.webp'}
              alt={name + ' · ' + address}
            />
          ))}
        </div>
      </section>
      {!home && (
        <div className="wrap">
          <ContactInfo />
        </div>
      )}
    </>
  );
}
