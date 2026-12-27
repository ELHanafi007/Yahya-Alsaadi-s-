import { z } from 'zod';

export const motorcycleTypeSchema = z.enum(['adventure', 'scooter', 'sport', 'naked', 'cruiser']);

export const motorcycleSchema = z.object({
  id: z.string(),
  index: z.string(),
  name: z.string(),
  brand: z.string(),
  type: motorcycleTypeSchema,
  engine: z.string(),
  transmission: z.string(),
  tags: z.array(z.string()),
  price: z.string(),
  priceMad: z.number().optional(),
  priceNote: z.string().optional(),
  availability: z.enum(['ask', 'listed', 'preorder']),
  image: z.string().min(1),
  imageIsOfficial: z.boolean().optional(),
  displacementCc: z.number().optional(),
  power: z.string(),
  torque: z.string(),
  weight: z.string(),
  seatHeight: z.string(),
  tank: z.string(),
  gears: z.string(),
  sourceUrl: z.string().url().optional(),
  listingUrl: z.string().url(),
  instagramUrl: z.string().url(),
});

export type Motorcycle = z.infer<typeof motorcycleSchema>;

export type FilterGroup = 'type' | 'brand' | 'price';

export type FilterOption = {
  group: FilterGroup;
  value: string;
  label: string;
  count: number;
};

export type SpecificationKey = 'displacementCc' | 'power' | 'torque' | 'weight' | 'seatHeight' | 'tank' | 'gears';
