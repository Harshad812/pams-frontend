import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Pet, PetFilter } from '../../types';
import { PetCard, PetFilters } from '../../components/Home';
import { useQuery } from '@tanstack/react-query';
import { PetServices } from '../../services/petServices';

import { Loader, NoData } from '../../components/common';

const INITIAL_FILTERS: PetFilter = {
  search: '',
  species: '',
  breed: '',
  age: '',
};

export const HomeContainer = () => {
  const navigate = useNavigate();

  const [filters, setFilters] = useState<PetFilter>(INITIAL_FILTERS);

  const perServices = new PetServices();

  const { data: pets, isLoading } = useQuery({
    queryKey: ['pets', filters],
    queryFn: () => perServices.getAllPets(),
  });

  const handleFilterChange = (key: keyof PetFilter, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    console.log('Filter changed:', key, value);
  };

  const handlePetClick = (pet: Pet) => {
    navigate(`/pets/${pet.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Find Your Perfect Companion
          </h1>
          <p className="mt-2 text-gray-600">
            Browse and filter our list of lovely pets looking for a home.
          </p>
        </header>

        <PetFilters filters={filters} onFilterChange={handleFilterChange} />

        {isLoading ? (
          <Loader />
        ) : (
          <>
            {(pets?.length ?? 0) > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {pets?.map((pet) => (
                  <PetCard key={pet.id} pet={pet} onClick={handlePetClick} />
                ))}
              </div>
            ) : (
              <NoData
                message="No pets found"
                description="Try adjusting your search or filters."
              />
            )}

            {/* {(pets?.length ?? 0) > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )} */}
          </>
        )}
      </div>
    </div>
  );
};
