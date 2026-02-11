

import React from 'react';
import { Person } from '../types';
import PersonCard from './PersonCard';

interface GlassmorphismCardProps {
  title: string;
  people: Person[];
  onPersonSave: (id: string, newName: string, newImageUrl: string) => void; // Prop for saving changes
}

const GlassmorphismCard: React.FC<GlassmorphismCardProps> = ({ title, people, onPersonSave }) => {
  return (
    <div className="relative w-full p-8 rounded-2xl border border-new-primary-blue shadow-2xl bg-gradient-to-br from-gray-700/30 to-gray-900/30 backdrop-blur-lg animate-fade-in-up overflow-hidden group animate-glow-slow">
      {/* Background glow effect for premium feel */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none z-0" style={{ boxShadow: 'inset 0 0 15px rgba(1, 148, 227, 0.2)' }}></div>
      
      <h2 className="text-4xl font-bold text-new-primary-blue text-center mb-10 relative z-10">
        {title}
      </h2>
      <div className="flex flex-col items-center gap-y-32 relative z-10"> {/* Single column, 128px vertical gap */}
        {people.map(person => (
          <PersonCard key={person.id} person={person} onSave={onPersonSave} />
        ))}
      </div>
    </div>
  );
};

export default GlassmorphismCard;