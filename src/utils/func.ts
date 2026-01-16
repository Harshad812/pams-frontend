import type { FilterObject } from '../types';

export const sanitizeFilters = (obj: FilterObject): FilterObject => {
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([, value]) => value !== undefined && value !== null && value !== '',
    ),
  );
};
