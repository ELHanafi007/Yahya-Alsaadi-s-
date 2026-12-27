'use client';
import Link from 'next/link';
import { cars, showroom, vehicleName } from '@/data/cars';
import { useText } from '@/components/navigation/language';
import { ContactInfo } from '@/components/dealer';
import { ShowroomMap } from './showroom-map';

const portraits = cars.slice(0, 4);
export function Visit() {
  const t = useText();
  const request = t(
    'Hello, could you send me the entrance location for Yahya Alsaadi Cars?',
    'السلام عليكم، ممكن ترسلون لي موقع مدخل معرض يحيى السعدي للسيارات؟',
    'Bonjour, pourriez-vous m’envoyer la localisation de l’entrée du showroom ?',
  );
  return (
    <main className="tour">
      <section className="arrival">
        <div>
          <p className="eyebrow">{t('Yahya Alsaadi Cars', 'معرض يحيى السعدي للسيارات', 'Yahya Alsaadi Cars')}</p>
          <h1>{t('Inside the showroom', 'داخل المعرض', 'Dans le showroom')}</h1>
          <p>
            {t(
              'Al Musannah, South Al Batinah · Oman',
              'المصنعة، جنوب الباطنة · عُمان',
              'Al Musannah, Al Batinah Sud · Oman',
            )}
          </p>
          <a href="#location" className="button light">
            {t('Plan your visit', 'خطط لزيارتك', 'Préparer ma visite')} <span>↓</span>
          </a>
        </div>
        <div className="sequence" dir="ltr">
          {portraits.map((car) => {
            const file = car.photos[0];
            return (
              <Link href={'/cars/' + car.slug} key={file}>
                <img alt={vehicleName(car)} src={'/alsaadi/' + file + '.webp'} />
                <span>
                  {car.model} <b>↗</b>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="wrap" id="location">
        <div className="route">
          <div>
            <p className="eyebrow">{t('Find us', 'موقعنا', 'Accès')}</p>
            <h2>{t('Al Musannah', 'المصنعة', 'Al Musannah')}</h2>
            <p>
              {t(
                'Find Yahya Alsaadi Cars in Al Muladdah, South Al Batinah. Use the showroom pin for directions.',
                'يقع معرض يحيى السعدي للسيارات في الملدة بولاية المصنعة، محافظة جنوب الباطنة.',
                'Le showroom se trouve à Al Muladdah, dans le gouvernorat d’Al Batinah Sud.',
              )}
            </p>
            <a className="button" href={showroom.maps} target="_blank" rel="noreferrer">
              Google Maps ↗
            </a>
            <a className="line-link" href={showroom.whatsapp + '?text=' + encodeURIComponent(request)}>
              {t('Ask for the entrance pin', 'اطلب موقع المدخل', 'Demander le point GPS')} ↗
            </a>
          </div>
          <ShowroomMap />
        </div>
        <ContactInfo />
      </section>
    </main>
  );
}
