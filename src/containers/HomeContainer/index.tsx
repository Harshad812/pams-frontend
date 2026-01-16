import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Pet, PetFilter } from '../../types';
import { PetCard, PetFilters } from '../../components/Home';
import { useQuery } from '@tanstack/react-query';
import { PetServices } from '../../services/petServices';

import { Loader, NoData, Pagination } from '../../components/common';
import { usePagination } from '../../hooks/usePagination';

const INITIAL_FILTERS: PetFilter = {
  search: '',
  species: '',
  breed: '',
  age: '',
};

export const HomeContainer = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState<PetFilter>(INITIAL_FILTERS);

  const perServices = new PetServices();

  const limit = 9;

  const { data: petsData, isLoading } = useQuery({
    queryKey: ['pets', { ...filters, page, limit }],
    queryFn: perServices.getAllAvailablePets,
  });

  const { handlePage, totalPage } = usePagination({
    perPageRecord: limit,
    totalRecord: petsData?.count || 0,
    setPage,
    page,
  });

  const handleFilterChange = useCallback(
    (key: keyof PetFilter, value: string) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const handlePetClick = (pet: Pet) => {
    navigate(`/pets/${pet._id}`);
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
            {(petsData?.pets?.length ?? 0) > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {petsData?.pets?.map((pet) => (
                  <PetCard key={pet._id} pet={pet} onClick={handlePetClick} />
                ))}
              </div>
            ) : (
              <NoData
                message="No pets found"
                description="Try adjusting your search or filters."
              />
            )}

            {(petsData?.pets?.length ?? 0) > 0 && (
              <Pagination
                page={page}
                handlePage={handlePage}
                totalPage={totalPage}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};
