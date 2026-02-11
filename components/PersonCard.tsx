
import React, { useState, useEffect } from 'react';
import { Person } from '../types';
import { PlusIcon } from './Icons';
// Removed: import { convertDriveLink } from '../utils/driveLinkConverter';

interface PersonCardProps {
  person: Person;
  onSave?: (id: string, newName: string, newImageUrl: string) => void;
}

const FALLBACK_IMAGE_URL = 'https://via.placeholder.com/150/222B42/0194E3?text=Click+to+upload+photo'; // Updated fallback placeholder

const PersonCard: React.FC<PersonCardProps> = ({ person, onSave }) => {
  const [editableName, setEditableName] = useState(person.name);
  const [editableImageUrl, setEditableImageUrl] = useState(person.imageUrl);
  // Removed: const [driveLinkInput, setDriveLinkInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    // When starting edit, ensure editableImageUrl is from person.imageUrl
    // Removed: and reset driveLinkInput
    if (isEditing) {
      setEditableImageUrl(person.imageUrl);
      // Removed: setDriveLinkInput('');
    }
  }, [isEditing, person.imageUrl]);


  const handleError = () => {
    setEditableImageUrl(FALLBACK_IMAGE_URL);
  };

  // Reinstated handleFileChange for local file uploads
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditableImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (onSave) {
      // Adjusted to always save the current editableImageUrl, no invalid-url check needed for local files
      onSave(person.id, editableName, editableImageUrl);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditableName(person.name);
    setEditableImageUrl(person.imageUrl);
    // Removed: setDriveLinkInput('');
    setIsEditing(false);
  };

  const renderAvatar = () => {
    // Check for FALLBACK_IMAGE_URL or empty/null editableImageUrl
    if (isEditing && (editableImageUrl === FALLBACK_IMAGE_URL || !editableImageUrl)) {
      return (
        <div className="w-28 h-28 rounded-full border-4 border-new-primary-blue mb-4 bg-gray-600 shadow-md flex items-center justify-center text-new-primary-blue text-5xl font-bold animate-fade-in">
          <PlusIcon className="w-12 h-12" />
        </div>
      );
    }
    return (
      <img
        src={editableImageUrl}
        alt={editableName}
        onError={handleError}
        className="w-28 h-28 rounded-full object-cover border-4 border-new-primary-blue mb-4 bg-gray-600 shadow-md"
      />
    );
  };

  return (
    <div
      className={`relative flex flex-col items-center bg-gray-800 p-8 rounded-xl shadow-xl transition-all duration-300 transform min-w-[200px] max-w-[280px] text-center border border-new-primary-blue cursor-pointer
        ${isEditing ? 'scale-105 shadow-2xl bg-gray-700 animate-glow' : 'hover:scale-105 hover:shadow-2xl'}`}
      onClick={() => !isEditing && setIsEditing(true)}
      role="button"
      aria-expanded={isEditing}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') !isEditing && setIsEditing(true); }}
    >
      {renderAvatar()}
      {isEditing && (editableImageUrl === FALLBACK_IMAGE_URL || !editableImageUrl) && (
        <p className="text-gray-400 text-xs mb-2 animate-fade-in">Click to upload photo</p>
      )}

      {isEditing ? (
        <input
          type="text"
          value={editableName}
          onChange={(e) => setEditableName(e.target.value)}
          className="bg-gray-900 text-gray-100 border border-gray-700 rounded px-2 py-1 mb-2 w-full text-center text-2xl font-bold"
          aria-label="Edit name"
        />
      ) : (
        <h3 className="text-2xl font-bold text-gray-100 truncate w-full mb-1">{editableName}</h3>
      )}

      {person.title && (
        <p className="text-base text-new-secondary-light-gray font-medium opacity-75">{person.title}</p>
      )}

      {isEditing && (
        <div className="mt-4 w-full flex flex-col items-center space-y-3 animate-fade-in-down">
          <label htmlFor={`file-upload-${person.id}`} className="sr-only">Upload photo for {person.name}</label>
          <input
            id={`file-upload-${person.id}`}
            type="file"
            accept="image/*"
            onChange={handleFileChange} // Reverted to handle local file change
            className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-new-primary-blue file:text-white hover:file:bg-new-primary-blue/80 cursor-pointer"
            aria-describedby={`file-upload-desc-${person.id}`}
          />
          <span id={`file-upload-desc-${person.id}`} className="sr-only">Choose an image file to upload as the profile picture.</span>
          <div className="flex space-x-3">
            <button onClick={handleSave} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-base font-semibold transition-colors duration-200">
              Save
            </button>
            <button onClick={handleCancel} className="px-5 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md text-base font-semibold transition-colors duration-200">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonCard;