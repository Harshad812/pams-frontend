import { useState } from 'react';
import { Tabs } from '../../components/common';
import { PetList } from '../../components/pets';
import { AdoptionsList } from '../../components/adoptions';

export const ManageAdoptionContainer = () => {
  const [activeTab, setActiveTab] = useState<'pets' | 'adoptions'>('pets');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-gray-700">
          Manage pets and adoption requests.
        </p>
      </div>

      <div className="mb-6">
        <Tabs
          tabs={[
            { label: 'Manage Pets', value: 'pets' },
            { label: 'Adoption Requests', value: 'adoptions' },
          ]}
          activeTab={activeTab}
          onTabChange={(value) => setActiveTab(value as 'pets' | 'adoptions')}
        />
      </div>

      {activeTab === 'pets' ? <PetList /> : <AdoptionsList />}
    </div>
  );
};
