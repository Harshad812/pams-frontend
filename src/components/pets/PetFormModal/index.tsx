import { useFormik } from 'formik';
import { useState } from 'react';
import { Button, Modal, Input, Select, ImageUpload } from '../../common';
import type { Pet } from '../../../types';
import {
  genderOptions,
  petValidationSchema,
  speciesOptions,
  statusOptions,
} from '../../../utils/constants';
import { useImageUpload } from '../../../hooks/useImageUpload';

interface PetFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<Pet>) => void;
  initialData?: Partial<Pet>;
  isLoading?: boolean;
}

export const PetFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading,
}: PetFormModalProps) => {
  const { uploadImage, uploading } = useImageUpload();
  const [previewUrl, setPreviewUrl] = useState<string>(
    initialData?.photos || '',
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: initialData?.name || '',
      breed: initialData?.breed || '',
      species: initialData?.species || '',
      age: initialData?.age?.toString() || '',
      description: initialData?.description || '',
      gender: initialData?.gender || 'Male',
      status: initialData?.status || 'available',
      location: initialData?.location || '',
      photoUrl: initialData?.photos || '',
    },
    validationSchema: petValidationSchema,
    onSubmit: async (values) => {
      let finalPhotoUrl = values.photoUrl;

      if (selectedFile) {
        const uploadedUrl = await uploadImage(selectedFile);
        if (!uploadedUrl) return;
        finalPhotoUrl = uploadedUrl;
      }

      onSubmit({
        ...values,
        age: Number(values.age),
        gender: values.gender as 'Male' | 'Female',
        photos: finalPhotoUrl,
      });
    },
  });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Pet' : 'Add New Pet'}
    >
      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <Input
          id="name"
          label="Name"
          {...formik.getFieldProps('name')}
          error={
            formik.touched.name && formik.errors.name
              ? formik.errors.name
              : undefined
          }
        />

        <div className="grid grid-cols-2 gap-4">
          <Select
            id="species"
            label="Species"
            {...formik.getFieldProps('species')}
            options={speciesOptions}
            error={
              formik.touched.species && formik.errors.species
                ? formik.errors.species
                : undefined
            }
          />
          <Input
            id="breed"
            label="Breed"
            {...formik.getFieldProps('breed')}
            error={
              formik.touched.breed && formik.errors.breed
                ? formik.errors.breed
                : undefined
            }
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            id="age"
            label="Age"
            type="number"
            min="0"
            {...formik.getFieldProps('age')}
            error={
              formik.touched.age && formik.errors.age
                ? formik.errors.age
                : undefined
            }
          />
          <Select
            id="gender"
            label="Gender"
            {...formik.getFieldProps('gender')}
            options={genderOptions}
            error={
              formik.touched.gender && formik.errors.gender
                ? formik.errors.gender
                : undefined
            }
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            id="location"
            label="Location"
            {...formik.getFieldProps('location')}
            error={
              formik.touched.location && formik.errors.location
                ? formik.errors.location
                : undefined
            }
          />
          <Select
            id="status"
            label="Status"
            {...formik.getFieldProps('status')}
            options={statusOptions}
            error={
              formik.touched.status && formik.errors.status
                ? formik.errors.status
                : undefined
            }
          />
        </div>

        <ImageUpload
          label="Pet Photo"
          previewUrl={previewUrl}
          onFileChange={handleImageChange}
          error={
            formik.touched.photoUrl && formik.errors.photoUrl
              ? formik.errors.photoUrl
              : undefined
          }
          touched={!!formik.touched.photoUrl}
        />
        {/* Hidden input to maintain formik state for validation */}
        <input type="hidden" {...formik.getFieldProps('photoUrl')} />

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Description
          </label>
          <textarea
            id="description"
            rows={3}
            {...formik.getFieldProps('description')}
            className={`mt-1 block w-full rounded-md border shadow-sm sm:text-sm p-2 ${
              formik.touched.description && formik.errors.description
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
            }`}
          />
          {formik.touched.description && formik.errors.description && (
            <p className="mt-1 text-xs text-red-500">
              {formik.errors.description}
            </p>
          )}
        </div>

        <div className="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
          <Button
            type="submit"
            variant="primary"
            className="w-full sm:col-start-2"
            disabled={isLoading || uploading || formik.isSubmitting}
          >
            {uploading
              ? 'Uploading Image...'
              : isLoading
                ? 'Saving...'
                : 'Save'}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="mt-3 w-full sm:mt-0 sm:col-start-1"
            onClick={onClose}
            disabled={isLoading || uploading}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
};
