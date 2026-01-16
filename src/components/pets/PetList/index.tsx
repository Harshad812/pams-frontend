import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { petServices } from '../../../services/petServices';
import { Button, Loader, Pagination } from '../../../components/common';
import { PetFormModal } from '../PetFormModal';
import type { Pet, PetsResponse } from '../../../types';
import { usePagination } from '../../../hooks/usePagination';

export const PetList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPet, setEditingPet] = useState<Partial<Pet> | undefined>(
    undefined,
  );
  const [page, setPage] = useState(1);
  const limit = 10;
  const queryClient = useQueryClient();

  // Queries
  const { data: petsData, isLoading: isLoadingPets } = useQuery<PetsResponse>({
    queryKey: ['pets', { page, limit }],
    queryFn: petServices.getAllPets,
  });

  const { totalPage, handlePage } = usePagination({
    page,
    setPage,
    totalRecord: petsData?.count || 0,
    perPageRecord: limit,
  });

  // Mutations
  const createPetMutation = useMutation({
    mutationFn: (data: Partial<Pet>) => petServices.createPet(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      setIsModalOpen(false);
      setEditingPet(undefined);
    },
  });

  const updatePetMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Pet> }) =>
      petServices.updatePet(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      setIsModalOpen(false);
      setEditingPet(undefined);
    },
  });

  const deletePetMutation = useMutation({
    mutationFn: (id: string) => petServices.deletePet(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets'] });
    },
  });

  // Handlers
  const handleDeletePet = (id: string) => {
    if (window.confirm('Are you sure you want to delete this pet?')) {
      deletePetMutation.mutate(id);
    }
  };

  const handleOpenAddModal = () => {
    setEditingPet(undefined);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (pet: Pet) => {
    setEditingPet(pet);
    setIsModalOpen(true);
  };

  const handleFormSubmit = (data: Partial<Pet>) => {
    if (editingPet?._id) {
      updatePetMutation.mutate({ id: editingPet._id, data });
    } else {
      createPetMutation.mutate(data);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button variant="primary" onClick={handleOpenAddModal}>
          Add New Pet
        </Button>
      </div>

      {isLoadingPets ? (
        <Loader />
      ) : (
        <>
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              {petsData?.pets.map((pet: Pet) => (
                <li
                  key={pet._id}
                  className="px-4 py-4 sm:px-6 flex justify-between items-center"
                >
                  <div className="flex items-center">
                    <div className="shrink-0 h-10 w-10">
                      <img
                        className="h-10 w-10 rounded-full object-cover"
                        src={pet.photos}
                        alt=""
                      />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {pet.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {pet.breed} - {pet.status}
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      className="text-xs"
                      onClick={() => handleOpenEditModal(pet)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      className="text-xs text-red-600 border-red-200 hover:bg-red-50"
                      onClick={() => handleDeletePet(pet._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </li>
              ))}
              {petsData?.pets.length === 0 && (
                <li className="px-4 py-8 text-center text-gray-500">
                  No pets found.
                </li>
              )}
            </ul>
          </div>
          {totalPage > 1 && (
            <Pagination
              page={page}
              totalPage={totalPage}
              handlePage={handlePage}
            />
          )}
        </>
      )}

      <PetFormModal
        key={editingPet?._id || 'new'}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingPet}
        isLoading={createPetMutation.isPending || updatePetMutation.isPending}
      />
    </div>
  );
};
