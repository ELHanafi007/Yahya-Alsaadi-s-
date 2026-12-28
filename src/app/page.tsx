'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Collection, Hero } from '@/components/vehicles';
import { Showroom } from '@/components/dealer';
import { useText } from '@/components/navigation/language';
import { cars, showroom, photo } from '@/data/cars';
import './landing.css';

function Finder() {
  const t = useText();
  const groups = [
    ['SUV', t('SUVs','دفع رباعي وكروس أوفر','SUV'), 'vx-5'],
    ['Sedan', t('Sedans','سيدان','Berlines'), 'camry-4'],
    ['Pickup', t('Pickups','بيك أب','Pick-up'), 'hil3'],
  ];
  return <section className="wrap finder">
    <p className="eyebrow">{t('Yahya Alsaadi Cars','معرض يحيى السعدي للسيارات','Yahya Alsaadi Cars')}</p>
    <h2>{t('Find your next car','اختر سيارتك القادمة','Trouvez votre prochaine voiture')}</h2>
    <div>{groups.map(([type,label,file]) =>
      <Link key={type} href={'/models?type='+type}>
        <img loading="lazy" src={photo(file)} alt=""/>
        <small dir="ltr">{String(cars.filter(c=>c.type===type).length).padStart(2,'0')} / {cars.length}</small>
        <h3>{label}<span>↗</span></h3>
      </Link>)}</div>
  </section>
}

function Spotlight() {
  const t = useText();
  const [index,select] = useState(0);
  const views = [
    ['hil1',t('Exterior','التصميم الخارجي','Extérieur'),t('The Hilux SR5 pairs a 2.7-litre engine with an automatic transmission and high and low range four-wheel drive.','يجمع هايلوكس SR5 بين محرك سعة 2.7 لتر وناقل حركة أوتوماتيكي ودفع رباعي مع دبل خفيف وثقيل.','Le Hilux SR5 associe un moteur de 2,7 litres à une boîte automatique et une transmission intégrale à gamme courte et longue.')],
    ['hil13',t('Cockpit','مقصورة القيادة','Poste de conduite'),t('Voice commands and cruise control keep the essentials within reach. A rear camera helps with tight parking spaces.','تحكّم بالأوامر الصوتية ومثبّت السرعة أثناء القيادة، واستعن بالكاميرا الخلفية عند الركن في الأماكن الضيقة.','Commandes vocales et régulateur de vitesse pour la route, caméra de recul pour les manœuvres.')],
    ['hil17',t('Comfort','الراحة','Confort'),t('Rear air conditioning keeps passengers cool. Up front, a wireless charger keeps your phone ready for the road.','تكييف خلفي لراحة الركاب وشاحن لاسلكي في الأمام ليبقى هاتفك جاهزاً طوال الرحلة.','Climatisation à l’arrière pour les passagers et recharge sans fil à l’avant pour votre téléphone.')]
  ];
  return <section className="focus">
    <div className="focus-image"><img loading="lazy" key={index} src={photo(views[index][0])} alt={'Hilux SR5 · '+views[index][1]}/></div>
    <div className="focus-copy">
      <p className="eyebrow"><bdi>Toyota / 2026</bdi></p>
      <h2><bdi>Hilux SR5</bdi></h2>
      <div className="focus-nav">{views.map(([,title],i)=><button key={i} aria-pressed={i===index} onClick={()=>select(i)}>{title}</button>)}</div>
      <p aria-live="polite" className="focus-description">{views[index][2]}</p>
      <Link className="button light" href="/cars/hilux-sr5">{t('Explore the Hilux','اكتشف هايلوكس','Découvrir le Hilux')} <span>↗</span></Link>
    </div>
  </section>
}

function Guide() {
  const t = useText();
  const items = [
    [t('How can I compare two cars?','كيف أقارن بين سيارتين؟','Comment comparer deux voitures ?'), t('Open the collection and select Compare vehicles. Choose two models to see their listed prices and specifications side by side.','افتح مجموعة السيارات واضغط على «قارن السيارات»، ثم اختر سيارتين لعرض الأسعار والمواصفات جنباً إلى جنب.','Dans la collection, choisissez Comparer puis sélectionnez deux modèles pour consulter leurs prix et leurs caractéristiques côte à côte.'),'/models',t('Collection','مجموعة السيارات','Collection')],
    [t('Can I pay in instalments?','هل يمكنني الشراء بالتقسيط؟','Puis-je payer en plusieurs fois ?'),t('The showroom helps with bank financing. Send the model and year to the sales team to check payment options for that vehicle.','يساعدك المعرض في إجراءات التمويل البنكي. أرسل اسم السيارة وسنة الموديل لفريق المبيعات لمعرفة خيارات التقسيط المتاحة لها.','Le showroom accompagne les démarches de financement bancaire. Envoyez le modèle et l’année pour connaître les options disponibles.'),showroom.whatsapp,'WhatsApp'],
    [t('What does the price include?','ماذا يشمل السعر؟','Que comprend le prix ?'),t('Some offers include registration and insurance. Ask the team to confirm coverage, warranty and the final price for your chosen car.','تشمل بعض العروض التسجيل والتأمين. تواصل مع الفريق لتأكيد التغطية والضمان والسعر النهائي لسيارتك.','Certaines offres incluent l’immatriculation et l’assurance. Confirmez la couverture, la garantie et le prix final avec notre équipe.'),'/contact',t('Contact sales','تواصل مع المبيعات','Contacter l’équipe')],
    [t('Where can I see the car?','أين يمكنني معاينة السيارة؟','Où voir la voiture ?'),t('Visit us in Al Muladdah, Al Musannah, Oman. Call before travelling to confirm the car is available and arrange a viewing.','تفضّل بزيارتنا في الملدة بولاية المصنعة، سلطنة عُمان. اتصل بنا قبل الزيارة لتأكيد توافر السيارة وتحديد موعد للمعاينة.','Retrouvez-nous à Al Muladdah, Al Musannah, Oman. Appelez avant votre visite pour confirmer la disponibilité et fixer un rendez-vous.'),'tel:'+showroom.phones[0].replaceAll(' ',''),showroom.phones[0]]
  ];
  return <section className="wrap answers">
    <div><p className="eyebrow">{t('Yahya Alsaadi Cars','معرض يحيى السعدي للسيارات','Yahya Alsaadi Cars')}</p>
    <h2>{t('Before your visit','قبل زيارتك','Avant votre visite')}</h2></div>
    <div>{items.map(([q,a,url,label])=><details key={url} name="guide"><summary>{q}</summary><p>{a}</p><a className="line-link" href={url}><bdi>{label}</bdi> ↗</a></details>)}</div>
  </section>
}

export default function HomePage() {
  return <main className="landing">
    <Hero />
    <Finder />
    <Spotlight />
    <Collection home />
    <Showroom home />
    <Guide />
  </main>;
}
