import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { PetServices } from '../../services/petServices';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { LoginRequiredModal } from './components/LoginRequiredModal';
import { AdoptionRequestModal } from './components/AdoptionRequestModal';
import { Button } from '../../components';

export const PetDetailsContainer = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAdoptModalOpen, setIsAdoptModalOpen] = useState(false);

  const petServices = new PetServices();

  const { data: petDetails, isLoading } = useQuery({
    queryKey: ['pet', id],
    queryFn: petServices.getPetById,
  });

  const adoptMutation = useMutation({
    mutationFn: ({ petId, message }: { petId: string; message: string }) =>
      petServices.adoptPet(petId, message),
    onSuccess: () => {
      setIsAdoptModalOpen(false);
      alert(`Adoption request for ${petDetails?.pet?.name} sent successfully!`);
    },
    onError: () => {
      alert('Failed to submit adoption request.');
    },
  });

  const handleAdoptClick = () => {
    if (!isAuthenticated) {
      setIsLoginModalOpen(true);
    } else {
      setIsAdoptModalOpen(true);
    }
  };

  const handleAdoptionSubmit = (message: string) => {
    if (id) {
      adoptMutation.mutate({ petId: id, message });
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!petDetails?.pet) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-bold text-gray-900">Pet not found</h2>
        <Button onClick={() => navigate('/')} className="mt-4">
          Go Back Home
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="relative h-96">
          <img
            src={petDetails?.pet?.photos}
            alt={petDetails?.pet?.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 bg-white/90 hover:bg-white rounded-full p-2 transition-colors duration-200 shadow-sm"
          >
            <svg
              className="w-6 h-6 text-gray-800"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </button>

          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-base capitalize font-medium bg-white ">
              {petDetails?.pet?.status}
            </span>
          </div>
        </div>

        <div className="px-6 py-8 sm:p-10">
          <div className="sm:flex sm:items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                {petDetails?.pet?.name}
              </h1>
              <p className="mt-2 text-lg text-gray-500">
                {petDetails?.pet?.breed} • {petDetails?.pet?.species} •{' '}
                {petDetails?.pet?.gender}
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-base font-medium bg-blue-100 text-blue-800">
                {petDetails?.pet?.age}{' '}
                {petDetails?.pet?.age === 1 ? 'Year' : 'Years'} Old
              </span>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-100 pt-8">
            <div className="flex items-center text-gray-500 mb-6">
              <svg
                className="w-5 h-5 mr-2 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {petDetails?.pet?.location}
            </div>
            <div className="prose max-w-none">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                About {petDetails?.pet?.name}
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {petDetails?.pet?.description ||
                  'No description available for this pet.'}
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-gray-100 flex gap-4">
            <Button
              variant="primary"
              className="flex-1 py-3 text-lg"
              onClick={handleAdoptClick}
            >
              Adopt {petDetails?.pet?.name}
            </Button>
            <Button
              variant="outline"
              className="flex-1 py-3 text-lg"
              onClick={() => navigate(-1)}
            >
              Go Back
            </Button>
          </div>
        </div>
      </div>

      <LoginRequiredModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

      <AdoptionRequestModal
        isOpen={isAdoptModalOpen}
        onClose={() => setIsAdoptModalOpen(false)}
        petName={petDetails?.pet?.name || 'Pet'}
        onSubmit={handleAdoptionSubmit}
        isSubmitting={adoptMutation.isPending}
      />
    </div>
  );
};
