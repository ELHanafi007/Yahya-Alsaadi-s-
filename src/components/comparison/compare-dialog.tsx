'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { motorcycles } from '@/data/motorcycles';

export function CompareDialog({ ids, onClose }: { ids: string[]; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const models = ids.flatMap(id => motorcycles.find(model => model.id === id) ?? []);
  useEffect(() => { dialog.current?.showModal(); }, []);
  const fields = [
    ['Price', 'price'], ['Category', 'type'], ['Engine', 'engine'], ['Displacement', 'displacementCc'],
    ['Maximum power', 'power'], ['Maximum torque', 'torque'], ['Transmission', 'transmission'],
    ['Weight', 'weight'], ['Seat height', 'seatHeight'], ['Fuel capacity', 'tank'],
  ] as const;
  return <dialog ref={dialog} className="match-dialog compare-modal-new" aria-labelledby="match-title" onClose={onClose}>
    <header><h2 id="match-title">Compare bikes<span>.</span></h2><button onClick={() => dialog.current?.close()} aria-label="Close comparison">Close ×</button></header>
    <div className="match-scroll" tabIndex={0} role="region" aria-label="Bike specifications, scroll to see more models">
      <table><caption className="visually-hidden">Specifications of selected motorcycles</caption><thead><tr><th scope="col">Model</th>{models.map(model => <th scope="col" key={model.id}><Link href={'/motorcycles/' + model.id}><img src={model.image} alt="" width="220" height="120"/>{model.name} ↗</Link></th>)}</tr></thead>
        <tbody>{fields.map(([label,key]) => <tr key={key}><th scope="row">{label}</th>{models.map(model => <td key={model.id}>{key === 'displacementCc' && model[key] ? model[key] + ' cc' : model[key] ?? 'Not published'}</td>)}</tr>)}</tbody>
      </table>
    </div>
  </dialog>;
}
