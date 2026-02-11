

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDownIcon } from './Icons';
import PersonCard from './PersonCard';
import { Person } from '../types'; // Import Person type

interface AccordionProps {
  title: string;
  people: Person[]; // Use Person type
  defaultOpen?: boolean;
  onPersonSave: (id: string, newName: string, newImageUrl: string) => void; // Prop for saving changes
}

const Accordion: React.FC<AccordionProps> = ({ title, people, defaultOpen = false, onPersonSave }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState('0px');

  useEffect(() => {
    if (contentRef.current) {
      // Use requestAnimationFrame to ensure accurate scrollHeight after DOM updates
      const updateHeight = () => {
        setContentHeight(isOpen ? `${contentRef.current!.scrollHeight}px` : '0px');
      };
      
      // Update height after a short delay to allow elements to render
      const timeoutId = setTimeout(updateHeight, 0); 
      window.addEventListener('resize', updateHeight); // Recalculate on resize

      return () => {
        clearTimeout(timeoutId);
        window.removeEventListener('resize', updateHeight);
      };
    }
  }, [isOpen, people]); // Recalculate if content changes

  return (
    <div className="w-full bg-gray-900 rounded-xl shadow-lg border border-new-primary-blue overflow-hidden animate-fade-in-up">
      <button
        className={`flex justify-between items-center w-full p-5 text-left font-semibold text-xl transition-all duration-300
          ${isOpen ? 'bg-new-primary-blue text-white' : 'bg-gray-800 text-new-secondary-light-gray hover:bg-gray-700 hover:text-new-primary-blue'}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${title.replace(/\s/g, '-')}`}
        id={`accordion-header-${title.replace(/\s/g, '-')}`}
      >
        <span>{title}</span>
        <ChevronDownIcon className={`w-7 h-7 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div
        id={`accordion-content-${title.replace(/\s/g, '-')}`}
        role="region"
        aria-labelledby={`accordion-header-${title.replace(/\s/g, '-')}`}
        style={{ height: contentHeight }} // Direct height for simpler animation
        className={`grid transition-[height,opacity] duration-300 ease-out overflow-hidden
          ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div ref={contentRef} className="p-8 bg-gray-900 overflow-hidden min-h-0">
          <div className="grid grid-cols-1 gap-y-32 justify-items-center"> {/* Single column, 128px vertical gap */}
            {people.map(person => (
              <PersonCard key={person.id} person={person} onSave={onPersonSave} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordion;