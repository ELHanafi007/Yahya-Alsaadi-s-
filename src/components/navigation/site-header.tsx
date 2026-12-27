'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { LanguagePicker, useText } from './language';
import { showroom } from '@/data/cars';

function Brand() {
  return (
    <Link className="brand" dir="ltr" href="/" aria-label="Yahya Alsaadi Cars">
      <img className="mark" src="/alsaadi/logo.png" alt="" />
      <span>
        YAHYA ALSAADI<small dir="rtl">يحيى السعدي للسيارات</small>
      </span>
    </Link>
  );
}

function Links({ close }: { close?: () => void }) {
  const t = useText();
  const path = usePathname();
  const pages = [
    ['/', t('Home', 'الرئيسية', 'Accueil')],
    ['/models', t('Collection', 'السيارات', 'Collection')],
    ['/stories', t('Showroom', 'المعرض', 'Showroom')],
    ['/contact', t('Contact', 'تواصل معنا', 'Contact')],
  ];
  return pages.map(([url, label]) => (
    <Link key={url} href={url} onClick={close} aria-current={path === url ? 'page' : undefined}>
      {label}
    </Link>
  ));
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const t = useText();
  return (
    <header
      className={'topbar ' + (path === '/' ? 'overlay ' : '') + (open ? 'expanded' : '')}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <div onClick={() => setOpen(false)}>
        <Brand />
      </div>
      <nav>
        <Links close={() => setOpen(false)} />
      </nav>
      <div className="actions">
        <LanguagePicker />
        <a className="call" href={showroom.whatsapp} target="_blank" rel="noreferrer">
          WhatsApp ↗
        </a>
        <button
          className="toggle"
          aria-label={t('Menu', 'القائمة', 'Menu')}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            '×'
          ) : (
            <>
              <i />
              <i />
            </>
          )}
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  const t = useText();
  return (
    <footer>
      <Brand />
      <nav>
        <Links />
      </nav>
      <a href={showroom.maps} target="_blank" rel="noreferrer">
        {t('Al Musannah, Oman', 'المصنعة، عُمان', 'Al Musannah, Oman')} ↗
      </a>
    </footer>
  );
}
