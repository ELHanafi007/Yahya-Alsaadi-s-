'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { showroom } from '@/data/cars';
import { ContactInfo } from '@/components/dealer';
import { useText } from '@/components/navigation/language';

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Muscat',
  hour: '2-digit',
  minute: '2-digit',
});
function LocalTime() {
  const t = useText();
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <p className="eyebrow">
      {t('Muscat time', 'توقيت مسقط', 'Heure de Muscat')} <time dir="ltr">{time}</time>
    </p>
  );
}

export function ContactPageContent() {
  const t = useText();
  return (
    <main className="reach">
      <section className="reach-hero">
        <div className="reach-copy">
          <p className="eyebrow">{t('Yahya Alsaadi Cars', 'معرض يحيى السعدي للسيارات', 'Yahya Alsaadi Cars')}</p>
          <h1>{t('Get in touch', 'تواصل معنا', 'Contactez-nous')}</h1>
          <p>
            {t(
              'Ask about a vehicle or arrange a private viewing in Al Musannah.',
              'استفسر عن سيارة أو احجز موعداً لمعاينتها في المصنعة.',
              'Renseignez-vous sur un véhicule ou organisez une visite à Al Musannah.',
            )}
          </p>
          <a className="button light" href={showroom.whatsapp} target="_blank" rel="noreferrer">
            {t('Chat on WhatsApp', 'تحدث معنا عبر واتساب', 'Écrire sur WhatsApp')} <span>↗</span>
          </a>
          <div className="reach-list">
            {showroom.phones.map((phone, i) => (
              <a key={phone} href={'tel:' + phone.replaceAll(' ', '')}>
                <span>
                  {t('Sales', 'المبيعات', 'Ventes')} 0{i + 1}
                </span>
                <bdi dir="ltr">{phone}</bdi>
                <i>↗</i>
              </a>
            ))}
            <a href={showroom.instagram}>
              <span>Instagram</span>
              <bdi dir="ltr">{showroom.handle}</bdi>
              <i>↗</i>
            </a>
          </div>
        </div>
        <Link className="diptych" href="/stories">
          <div>
            <img src="/alsaadi/hil0.webp" alt="Toyota Hilux SR5" />
          </div>
          <div>
            <img src="/alsaadi/hil11.webp" alt="" />
            <span>{t('Inside the showroom', 'داخل المعرض', 'Dans le showroom')} ↗</span>
          </div>
        </Link>
      </section>
      <section className="wrap reach-visit">
        <div>
          <LocalTime />
          <h2>{t('Plan your visit', 'خطط لزيارتك', 'Votre visite')}</h2>
          <Link className="line-link" href="/stories#location">
            {t('Explore the map', 'عرض الخريطة', 'Explorer la carte')} ↗
          </Link>
        </div>
        <ContactInfo visitOnly />
      </section>
    </main>
  );
}
