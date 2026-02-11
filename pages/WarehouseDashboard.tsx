

import React, { useState } from 'react';
import ProfileCard from '../components/ProfileCard';
import Accordion from '../components/Accordion';
import GlassmorphismCard from '../components/GlassmorphismCard';
import { WAREHOUSE_HIERARCHY } from '../constants';
import PersonCard from '../components/PersonCard'; // For supervisor direct display
import { Person } from '../types'; // Import Person type

// Define ShiftToggle component here for simplicity
interface ShiftToggleProps {
  activeShift: 'morning' | 'night' | 'swing';
  onShiftChange: (shift: 'morning' | 'night' | 'swing') => void;
}

const ShiftToggle: React.FC<ShiftToggleProps> = ({ activeShift, onShiftChange }) => {
  const getButtonClass = (shift: string) => `
    flex-1 py-3 px-6 text-center text-lg font-semibold rounded-lg transition-all duration-300 ease-in-out
    ${activeShift === shift
      ? 'bg-new-primary-blue text-white shadow-lg'
      : 'bg-gray-700 text-new-secondary-light-gray hover:bg-gray-600 hover:text-new-primary-blue'
    }
  `;

  return (
    <div className="flex justify-center space-x-4 mb-16 p-2 bg-gray-900 rounded-xl shadow-inner border border-new-primary-blue max-w-lg mx-auto">
      <button onClick={() => onShiftChange('morning')} className={getButtonClass('morning')}>
        ☀️ Morning Shift
      </button>
      <button onClick={() => onShiftChange('night')} className={getButtonClass('night')}>
        🌙 Night Shift
      </button>
      <button onClick={() => onShiftChange('swing')} className={getButtonClass('swing')}>
        🔄 Swing Crew
      </button>
    </div>
  );
};

const WarehouseDashboard: React.FC = () => {
  const [activeShift, setActiveShift] = useState<'morning' | 'night' | 'swing'>('morning');
  const [hierarchyData, setHierarchyData] = useState(WAREHOUSE_HIERARCHY);

  const handlePersonSave = (shiftKey: 'morningShift' | 'nightShift' | 'swingCrew', role: string, id: string, newName: string, newImageUrl: string) => {
    setHierarchyData(prevData => {
      const newData = { ...prevData };
      if (shiftKey === 'swingCrew') {
        newData.swingCrew = newData.swingCrew.map(person => 
          person.id === id ? { ...person, name: newName, imageUrl: newImageUrl } : person
        );
      } else {
        const shift = newData[shiftKey];
        if (role === 'manager' || role === 'supervisor') {
          if (shift[role as 'manager' | 'supervisor'].id === id) {
            shift[role as 'manager' | 'supervisor'] = { ...shift[role as 'manager' | 'supervisor'], name: newName, imageUrl: newImageUrl };
          }
        } else if (role === 'techSupport' || role === 'crew') {
          (shift[role as 'techSupport' | 'crew'] as Person[]) = (shift[role as 'techSupport' | 'crew'] as Person[]).map(person =>
            person.id === id ? { ...person, name: newName, imageUrl: newImageUrl } : person
          );
        }
      }
      return newData;
    });
  };

  const currentShift = activeShift === 'morning' ? hierarchyData.morningShift : hierarchyData.nightShift;

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-6 bg-black rounded-xl shadow-2xl border border-new-primary-blue animate-fade-in-up">
      <h1 className="text-5xl font-extrabold text-center text-new-primary-blue mb-12 tracking-wide">
        Warehouse Hierarchy
      </h1>

      <ShiftToggle activeShift={activeShift} onShiftChange={setActiveShift} />

      {activeShift === 'morning' && (
        <div className="flex flex-col items-center space-y-32 p-8 bg-gray-900 rounded-xl shadow-lg border border-new-primary-blue">
          <h2 className="text-4xl font-bold text-new-primary-blue">Morning Shift</h2>
          <ProfileCard
            person={hierarchyData.morningShift.manager}
            onSave={(id, newName, newImageUrl) => handlePersonSave('morningShift', 'manager', id, newName, newImageUrl)}
          />

          <div className="w-full space-y-32">
            <Accordion
              title="Tech Support"
              people={hierarchyData.morningShift.techSupport}
              onPersonSave={(id, newName, newImageUrl) => handlePersonSave('morningShift', 'techSupport', id, newName, newImageUrl)}
            />

            <div className="w-full flex flex-col items-center p-4 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-new-secondary-light-gray mb-8">Supervisor</h3>
              <PersonCard
                person={hierarchyData.morningShift.supervisor}
                onSave={(id, newName, newImageUrl) => handlePersonSave('morningShift', 'supervisor', id, newName, newImageUrl)}
              />
            </div>

            <Accordion
              title="Morning Crew"
              people={hierarchyData.morningShift.crew}
              onPersonSave={(id, newName, newImageUrl) => handlePersonSave('morningShift', 'crew', id, newName, newImageUrl)}
            />
          </div>
        </div>
      )}

      {activeShift === 'night' && (
        <div className="flex flex-col items-center space-y-32 p-8 bg-gray-900 rounded-xl shadow-lg border border-new-primary-blue">
          <h2 className="text-4xl font-bold text-new-primary-blue">Night Shift</h2>
          <ProfileCard
            person={hierarchyData.nightShift.manager}
            onSave={(id, newName, newImageUrl) => handlePersonSave('nightShift', 'manager', id, newName, newImageUrl)}
          />

          <div className="w-full space-y-32">
            <Accordion
              title="Tech Support"
              people={hierarchyData.nightShift.techSupport}
              onPersonSave={(id, newName, newImageUrl) => handlePersonSave('nightShift', 'techSupport', id, newName, newImageUrl)}
            />

            <div className="w-full flex flex-col items-center p-4 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-new-secondary-light-gray mb-8">Supervisor</h3>
              <PersonCard
                person={hierarchyData.nightShift.supervisor}
                onSave={(id, newName, newImageUrl) => handlePersonSave('nightShift', 'supervisor', id, newName, newImageUrl)}
              />
            </div>

            <Accordion
              title="Night Crew"
              people={hierarchyData.nightShift.crew}
              onPersonSave={(id, newName, newImageUrl) => handlePersonSave('nightShift', 'crew', id, newName, newImageUrl)}
            />
          </div>
        </div>
      )}

      {activeShift === 'swing' && (
        <div className="flex flex-col items-center space-y-32 p-8 bg-gray-900 rounded-xl shadow-lg border border-new-primary-blue">
           <GlassmorphismCard
            title="Swing Crew"
            people={hierarchyData.swingCrew}
            onPersonSave={(id, newName, newImageUrl) => handlePersonSave('swingCrew', '', id, newName, newImageUrl)}
          />
        </div>
      )}
    </div>
  );
};

export default WarehouseDashboard;