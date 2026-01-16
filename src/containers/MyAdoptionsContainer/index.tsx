import { useQuery } from '@tanstack/react-query';
import { PetServices } from '../../services/petServices';
import { Loader, NoData } from '../../components/common';
import { useNavigate } from 'react-router-dom';

import type { Adoption } from '../../types';

export const MyAdoptionsContainer = () => {
  const navigate = useNavigate();
  const petServices = new PetServices();

  const { data, isLoading } = useQuery({
    queryKey: ['adoptions-user'],
    queryFn: petServices.getAdoptionById,
  });

  // "pending", "approved", "rejected", "adopted"
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'adopted':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            My Application Status
          </h1>
          <p className="mt-2 text-gray-600">
            Track the status of your adoption requests.
          </p>
        </header>

        {(data?.adoptions?.length ?? 0) > 0 ? (
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul role="list" className="divide-y divide-gray-200">
              {data?.adoptions?.map((adoption: Adoption) => (
                <li key={adoption._id}>
                  <div className="px-4 py-4 sm:px-6 hover:bg-gray-50 transition duration-150 ease-in-out">
                    <div className="flex items-center justify-between">
                      <div
                        className="flex items-center cursor-pointer"
                        onClick={() => navigate(`/pets/${adoption.pet._id}`)}
                      >
                        <div className="shrink-0 h-16 w-16">
                          <img
                            className="h-16 w-16 rounded-lg object-cover"
                            src={adoption.pet.photos}
                            alt={adoption.pet.name}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-blue-600 truncate">
                            {adoption.pet.name}
                          </div>
                          <div className="flex mt-1 text-sm text-gray-500">
                            <span>
                              Application submitted on{' '}
                              {new Date(
                                adoption.createdAt,
                              ).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="shricreatenk-0 flex flex-col items-end">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(adoption.status)}`}
                        >
                          {adoption.status.charAt(0).toUpperCase() +
                            adoption.status.slice(1)}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 pl-20">
                      <p className="text-sm text-gray-500">
                        <span className="font-medium">Your Message:</span>{' '}
                        {adoption.message}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <NoData
            message="No adoptions found"
            description="You haven't applied for any pets yet."
          />
        )}
      </div>
    </div>
  );
};
