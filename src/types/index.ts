export type FilterObject = Record<string, unknown>;

export interface Pet {
  _id: string;
  name: string;
  breed: string;
  species: string;
  age: number;
  photos: string;
  description: string;
  gender: 'Male' | 'Female';
  status: string;
  location?: string;
  createdBy: number;
  created_at: string;
  updated_at: string;
  creator: Partial<User>;
}

export interface PetFilter {
  search: string;
  species: string;
  breed: string;
  age: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export interface ApiResponse {
  status: string;
  message: string;
}

export interface PetsResponse extends ApiResponse {
  count: number;
  pets: Pet[];
  totalPages: number;
  currentPage: number;
}

export interface PetDetailsResponse extends ApiResponse {
  pet: Pet;
}

export interface Adoption {
  _id: string;
  user: User;
  status: 'pending' | 'approved' | 'rejected' | 'adopted';
  message: string;
  createdAt: string;
  updatedAt: string;
  pet: Pet;
}

export interface AdoptionsResponse extends ApiResponse {
  adoptions: Adoption[];
}

export interface SpeciesResponse extends ApiResponse {
  species: string[];
}

export interface BreedResponse extends ApiResponse {
  breeds: string[];
}

export interface Notification {
  _id: string;
  user: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationResponse extends ApiResponse {
  notifications: Notification[];
}
