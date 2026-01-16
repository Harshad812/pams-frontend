import React from 'react';

interface ImageUploadProps {
  label: string;
  previewUrl?: string;
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  touched?: boolean;
  id?: string;
  name?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  label,
  previewUrl,
  onFileChange,
  error,
  touched,
  id = 'photo-upload',
  name = 'photo-upload',
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="mt-1 flex items-center space-x-4">
        {previewUrl && (
          <div className="shrink-0 h-20 w-20 relative">
            <img
              className="h-20 w-20 rounded-lg object-cover border border-gray-200"
              src={previewUrl}
              alt="Preview"
            />
          </div>
        )}
        <div className="flex-1">
          <input
            id={id}
            name={name}
            type="file"
            accept="image/*"
            onChange={onFileChange}
            className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-blue-700
              hover:file:bg-blue-100"
          />
        </div>
      </div>
      {touched && error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};
