import { motorcycleSchema } from '@/types/motorcycle';
import showroomModels from './showroom-models.json';

export const motorcycles = motorcycleSchema.array().parse(showroomModels);
