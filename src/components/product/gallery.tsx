'use client';

import { useText } from '../navigation/language';
import { useEffect, useRef, useState } from 'react';

export type Slide = { src: string; small: string; thumb: string; label: string };
export function Gallery({ name, slides }: { name: string; slides: Slide[] }) {
  const t = useText();
  const [index, setIndex] = useState(0);
  const [large, setLarge] = useState(false);
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const slide = slides[index];
  const multiple = slides.length > 1;
  useEffect(() => {
    const strip = (large ? dialog.current : root.current)?.querySelector('.gallery-thumbs');
    const current = strip?.children[index] as HTMLElement | undefined;
    if (strip && current) {
      const x = current.getBoundingClientRect().left - strip.getBoundingClientRect().left;
      if (x < 0 || x + current.offsetWidth > strip.clientWidth)
        strip.scrollLeft += x + (current.offsetWidth - strip.clientWidth) / 2;
    }
  }, [index, large]);
  const step = (delta: number) => setIndex((value) => (value + delta + slides.length) % slides.length);
  useEffect(() => {
    if (!large || !multiple) return;
    const next = new Image();
    next.src = slides[(index + 1) % slides.length].src;
  }, [index, large, slides, multiple]);
  function frame(full: boolean) {
    return (
      <div
        className="gallery-frame"
        onTouchStart={(e) => {
          touch.current = [e.touches[0].clientX, e.touches[0].clientY];
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current[0],
            dy = e.changedTouches[0].clientY - touch.current[1];
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <img
          key={slide.src}
          src={slide.src}
          srcSet={!full && slide.small !== slide.src ? slide.small + ' 640w, ' + slide.src + ' 1350w' : undefined}
          sizes={full ? '100vw' : '(max-width:700px) 90vw, 48vw'}
          alt={name + ' — ' + slide.label}
          loading="eager"
        />
      </div>
    );
  }
  function controls(full: boolean) {
    return (
      <>
        <div className="gallery-bar">
          <div aria-live="polite">
            <small dir="ltr">
              {index + 1} / {slides.length}
            </small>
            <strong>{slide.label}</strong>
          </div>
          <div>
            {multiple && <><button
              aria-label={t('Previous photo', 'الصورة السابقة', 'Photo précédente')}
              onClick={() => step(-1)}
            >
              ←
            </button>
            <button
              aria-label={t('Next photo', 'الصورة التالية', 'Photo suivante')}
              onClick={() => step(1)}
            >
              →
            </button>
            </>}
            {!full && (
              <button
                onClick={() => {
                  dialog.current?.showModal();
                  setLarge(true);
                }}
              >
                {t('Full screen', 'ملء الشاشة', 'Plein écran')} ⤢
              </button>
            )}
          </div>
        </div>
        {multiple && <div
          className="gallery-thumbs"
          aria-label={t('Choose photograph', 'اختر صورة', 'Choisir une photo')}
        >
          {slides.map((item, i) => (
            <button
              key={item.src}
              aria-label={i + 1 + ', ' + item.label}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <img src={item.thumb} alt="" width="80" height="56" loading="lazy" />
            </button>
          ))}
        </div>}
      </>
    );
  }
  return (
    <section
      ref={root}
      className="product-gallery"
      id="gallery"
      aria-label={t('Photos', 'الصور', 'Photos')}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          step(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      {frame(false)}
      {controls(false)}
      <dialog
        className="gallery-full"
        ref={dialog}
        aria-label={name + ' · ' + slide.label}
        onClose={() => setLarge(false)}
      >
        {large && (
          <>
            <header>
              <strong>{name}</strong>
              <button onClick={() => dialog.current?.close()}>{t('Close', 'إغلاق', 'Fermer')} ×</button>
            </header>
            {frame(true)}
            {controls(true)}
          </>
        )}
      </dialog>
    </section>
  );
}
