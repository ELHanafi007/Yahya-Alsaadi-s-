'use client';

import { useEffect, useRef, useState } from 'react';
import { showroom } from '@/data/cars';
import type { Map as LibreMap } from 'maplibre-gl';
import { useText } from '@/components/navigation/language';
import 'maplibre-gl/dist/maplibre-gl.css';

const destination = {
  center: showroom.center,
  zoom: 16,
  pitch: 32,
  bearing: -12,
};
const duration = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2600);

export function ShowroomMap() {
  const t = useText();
  const host = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const instance = useRef<LibreMap | undefined>(undefined);
  const [status, setStatus] = useState<'waiting' | 'ready' | 'offline'>('waiting');
  useEffect(() => {
    const container = host.current!;
    let disposed = false;
    let interrupted = false;
    let timer: ReturnType<typeof setTimeout>;
    let marker: HTMLElement | undefined;
    const reveal = () => marker?.classList.add('arrived');
    const interrupt = () => {
      interrupted = true;
      instance.current?.stop();
      reveal();
    };
    const events = ['pointerdown', 'wheel', 'keydown'];
    events.forEach((event) =>
      container.addEventListener(event, interrupt, { capture: true, passive: true }),
    );
    const offline = () => {
      if (disposed) return;
      instance.current?.remove();
      instance.current = undefined;
      setStatus('offline');
    };
    async function start() {
      try {
        const gl = await import('maplibre-gl');
        if (disposed) return;
        const map = new gl.Map({
          container,
          style: '/maps/showroom.json',
          center: [57.645, 23.75],
          zoom: 11,
          cooperativeGestures: true,
          maxPitch: 65,
          canvasContextAttributes: { antialias: true },
        });
        instance.current = map;
        timer = setTimeout(offline, 10000);
        map.addControl(new gl.NavigationControl({ visualizePitch: true }));
        map.addControl(new gl.FullscreenControl({ container: frame.current! }));
        const pin = document.createElement('span');
        marker = pin;
        pin.className = 'location-pin';
        pin.textContent = 'YAHYA ALSAADI';
        new gl.Marker({ element: pin, anchor: 'bottom' })
          .setLngLat(showroom.center)
          .addTo(map);
        map.once('load', () => {
          clearTimeout(timer);
          setStatus('ready');
          if (interrupted) {
            reveal();
            return;
          }
          map.once('moveend', reveal);
          map.easeTo({ ...destination, duration: duration() });
        });
        map.on('error', (event) => {
          if (
            !map.getStyle() ||
            (/(?:fetch|network|failed|load)/i.test(event.error.message) &&
              !map.isSourceLoaded('openmaptiles'))
          ) {
            clearTimeout(timer);
            offline();
          }
        });
      } catch {
        offline();
      }
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        void start();
      }
    });
    observer.observe(container);
    return () => {
      disposed = true;
      observer.disconnect();
      clearTimeout(timer);
      events.forEach((event) => container.removeEventListener(event, interrupt, true));
      instance.current?.remove();
      instance.current = undefined;
    };
  }, []);
  const label = t('Al Musannah map', 'خريطة المصنعة', 'Carte de Al Musannah');
  return (
    <div className="location-frame" ref={frame} dir="ltr">
      <div ref={host} className="location-canvas" aria-label={label} />
      {status === 'ready' && (
        <button
          className="map-focus"
          onClick={() =>
            instance.current?.easeTo({ ...destination, duration: Math.min(duration(), 850) })
          }
        >
          ◎ {t('Recenter', 'توسيط الخريطة', 'Recentrer')}
        </button>
      )}
      {status === 'offline' && (
        <iframe
          title={label}
          src="https://www.openstreetmap.org/export/embed.html?bbox=57.619%2C23.734%2C57.642%2C23.750&layer=mapnik&marker=23.7419375%2C57.630328125"
        />
      )}
      {status === 'waiting' && (
        <span className="map-focus">{t('Loading map…', 'تحميل الخريطة…', 'Chargement…')}</span>
      )}
    </div>
  );
}
