import type { Motorcycle } from '@/types/motorcycle';

export function attributes(model: Motorcycle) {
  const kind = model.type[0].toUpperCase() + model.type.slice(1);
  const cylinders = /twin|bicylindre/i.test(model.engine) ? 'Twin' :
    model.engine.includes('inline-four') ? 'Inline-four' : /single|monocylindre/i.test(model.engine) ? 'Single' : null;
  const gearbox = model.gears === '6' ? '6-speed' : model.gears === 'CVT' ? 'CVT' : null;
  return [kind, cylinders, gearbox].filter(Boolean);
}

export function cardSpecs(model: Motorcycle) {
  return [
    ['Displacement', model.displacementCc ? model.displacementCc + ' cc' : 'Not listed'],
    ['Maximum power', model.power.split(' at ')[0]],
    ['Maximum torque', model.torque.split(' at ')[0]],
  ];
}

export function priceLabel(model: Motorcycle) {
  return model.priceMad ? model.price : 'Price on request';
}
