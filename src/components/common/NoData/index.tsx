import React from 'react';

interface NoDataProps {
  message?: string;
  description?: string;
  icon?: React.ReactNode;
}

export const NoData: React.FC<NoDataProps> = ({
  message = 'No data found',
  description,
  icon,
}) => {
  return (
    <div className="text-center py-20 bg-white rounded-xl border border-gray-100 shadow-sm">
      {icon || (
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      )}
      <h3 className="mt-2 text-sm font-medium text-gray-900">{message}</h3>
      {description && (
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      )}
    </div>
  );
};
