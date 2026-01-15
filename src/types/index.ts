export interface Pet {
  id: string;
  name: string;
  breed: string;
  species: string;
  age: number;
  image: string;
  description: string;
  gender: 'Male' | 'Female';
  location: string;
}

export interface PetFilter {
  search: string;
  species: string;
  breed: string;
  age: string;
}
