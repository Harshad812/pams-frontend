import React from 'react';
import type { Pet } from '../../types';
import { Card } from '../common/Card';

interface PetCardProps {
  pet: Pet;
  onClick: (pet: Pet) => void;
}

export const PetCard: React.FC<PetCardProps> = ({ pet, onClick }) => {
  return (
    <Card
      onClick={() => onClick(pet)}
      className="cursor-pointer group flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={pet.photos}
          alt={pet.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm capitalize px-2 py-1 rounded-full text-xs font-semibold text-gray-700">
          {pet.status}
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900">{pet.name}</h3>
          <span className="text-sm text-blue-600 font-medium whitespace-nowrap">
            {pet.age} {pet.age === 1 ? 'yr' : 'yrs'}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-1">{pet.breed}</p>
        <div className="mt-auto pt-3 flex items-center text-gray-500 text-xs gap-1">
          <svg
            className="w-4 h-4"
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
          {pet.location}
        </div>
      </div>
    </Card>
  );
};
