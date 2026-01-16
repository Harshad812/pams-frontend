import React, { useEffect, useState } from 'react';
import type { PetFilter } from '../../types';
import { SearchInput, Select } from '../common';
import { AGE_OPTIONS } from '../../utils/constants';
import { useQuery } from '@tanstack/react-query';
import { PetServices } from '../../services/petServices';

interface PetFiltersProps {
  filters: PetFilter;
  onFilterChange: (key: keyof PetFilter, value: string) => void;
}

export const PetFilters = React.memo<PetFiltersProps>(
  ({ filters, onFilterChange }) => {
    const [searchTerm, setSearchTerm] = useState(filters.search);

    const petServices = new PetServices();

    const { data: speciesList } = useQuery({
      queryKey: ['species'],
      queryFn: () => petServices.getSpecies(),
    });

    const { data: breedList } = useQuery({
      queryKey: ['breeds'],
      queryFn: () => petServices.getBreeds(),
    });

    useEffect(() => {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSearchTerm(filters.search);
    }, [filters.search]);

    useEffect(() => {
      const timerId = setTimeout(() => {
        onFilterChange('search', searchTerm);
      }, 500);

      return () => {
        clearTimeout(timerId);
      };
    }, [searchTerm, onFilterChange]);

    return (
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <SearchInput
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {speciesList?.species?.length && (
            <Select
              value={filters.species}
              onChange={(e) => onFilterChange('species', e.target.value)}
              options={
                speciesList?.species?.map((species) => ({
                  value: species,
                  label: species,
                })) || []
              }
            />
          )}

          {breedList?.breeds?.length && (
            <Select
              value={filters.breed}
              onChange={(e) => onFilterChange('breed', e.target.value)}
              options={breedList?.breeds?.map((breed) => ({
                value: breed,
                label: breed,
              }))}
            />
          )}
          <Select
            value={filters.age}
            onChange={(e) => onFilterChange('age', e.target.value)}
            options={AGE_OPTIONS}
          />
        </div>
      </div>
    );
  },
);
