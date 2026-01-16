import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { petServices } from '../../../services/petServices';
import { AdoptionsTable } from '../AdoptionsTable';
import type { AdoptionsResponse } from '../../../types';

export const AdoptionsList = () => {
  const queryClient = useQueryClient();

  // Queries
  const { data: adoptionsData, isLoading: isLoadingAdoptions } =
    useQuery<AdoptionsResponse>({
      queryKey: ['adoptions-all'],
      queryFn: petServices.getMyAdoptions,
    });

  // Mutations
  const updateAdoptionStatusMutation = useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: 'approved' | 'rejected';
    }) => petServices.updateAdoptionStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adoptions-all'] });
    },
  });

  const handleUpdateStatus = (id: string, status: 'approved' | 'rejected') => {
    if (window.confirm(`Are you sure you want to ${status} this request?`)) {
      updateAdoptionStatusMutation.mutate({ id, status });
    }
  };

  return (
    <div className="space-y-4">
      <AdoptionsTable
        adoptions={adoptionsData?.adoptions || []}
        onUpdateStatus={handleUpdateStatus}
        isLoading={isLoadingAdoptions}
      />
    </div>
  );
};
