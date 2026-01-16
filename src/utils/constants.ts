import * as Yup from 'yup';

export const SPECIES_OPTIONS = [
  { label: 'All Species', value: '' },
  { label: 'Dog', value: 'Dog' },
  { label: 'Cat', value: 'Cat' },
  { label: 'Bird', value: 'Bird' },
  { label: 'Other', value: 'Other' },
];

export const BREED_OPTIONS = [
  { label: 'All Breeds', value: '' },
  { label: 'Breed 1', value: 'Breed 1' },
  { label: 'Breed 2', value: 'Breed 2' },
  { label: 'Breed 3', value: 'Breed 3' },
];

export const AGE_OPTIONS = [
  { label: 'All Ages', value: '' },
  { label: 'Baby (0-1 yr)', value: 'Baby' },
  { label: 'Young (1-3 yrs)', value: 'Young' },
  { label: 'Adult (3-8 yrs)', value: 'Adult' },
  { label: 'Senior (8+ yrs)', value: 'Senior' },
];

export const speciesOptions = [
  { label: 'Select Species', value: '' },
  { label: 'Dog', value: 'Dog' },
  { label: 'Cat', value: 'Cat' },
  { label: 'Bird', value: 'Bird' },
  { label: 'Other', value: 'Other' },
];

export const genderOptions = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
];

export const statusOptions = [
  { label: 'Available', value: 'available' },
  { label: 'Pending', value: 'pending' },
  { label: 'Adopted', value: 'adopted' },
];

export const registerInitialValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export const loginInitialValues = {
  email: '',
  password: '',
};

export const registerSchema = Yup.object({
  name: Yup.string().required('Full Name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match')
    .required('Confirm Password is required'),
});

export const loginSchema = Yup.object({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string().required('Password is required'),
});

export const petValidationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  species: Yup.string().required('Species is required'),
  breed: Yup.string().required('Breed is required'),
  age: Yup.number()
    .required('Age is required')
    .min(0, 'Age must be a positive number')
    .max(100, 'Age likely too high'),
  gender: Yup.string().oneOf(['Male', 'Female']).required('Gender is required'),
  status: Yup.string()
    .oneOf(['available', 'pending', 'adopted'])
    .required('Status is required'),
  photoUrl: Yup.string().url('Must be a valid URL'),
  description: Yup.string().required('Description is required'),
  location: Yup.string().required('Location is required'),
});
