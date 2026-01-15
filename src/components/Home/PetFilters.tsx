import React from 'react';
import type { PetFilter } from '../../types';
import { SearchInput, Select } from '../common';
import {
  AGE_OPTIONS,
  BREED_OPTIONS,
  SPECIES_OPTIONS,
} from '../../utils/constants';

interface PetFiltersProps {
  filters: PetFilter;
  onFilterChange: (key: keyof PetFilter, value: string) => void;
}

export const PetFilters: React.FC<PetFiltersProps> = ({
  filters,
  onFilterChange,
}) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SearchInput
          placeholder="Search by name..."
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
        />

        <Select
          value={filters.species}
          onChange={(e) => onFilterChange('species', e.target.value)}
          options={SPECIES_OPTIONS}
        />

        <Select
          value={filters.breed}
          onChange={(e) => onFilterChange('breed', e.target.value)}
          options={BREED_OPTIONS}
        />

        <Select
          value={filters.age}
          onChange={(e) => onFilterChange('age', e.target.value)}
          options={AGE_OPTIONS}
        />
      </div>
    </div>
  );
};
