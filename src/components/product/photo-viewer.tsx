'use client';

import { useRef } from 'react';

export function PhotoViewer({ name, src }: { name: string; src: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button className="photo-enlarge" aria-haspopup="dialog" aria-label={'Enlarge photo of ' + name}
      onClick={() => dialog.current?.showModal()}><span aria-hidden="true">⤢</span> View photo</button>
    <dialog ref={dialog} className="studio-lightbox" aria-label={name + ' photograph'}>
      <header><strong>{name}</strong><button onClick={() => dialog.current?.close()}>Close ×</button></header>
      <img src={src} alt={name} />
    </dialog>
  </>;
}
