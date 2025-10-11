import React, { useState } from 'react';
import { Character } from '../types/character';
import './CharacterSelector.css';

interface CharacterSelectorProps {
  selectedCharacter: Character;
  onCharacterChange: (character: Character) => void;
  isDisabled?: boolean;
}

const CharacterSelector: React.FC<CharacterSelectorProps> = ({
  selectedCharacter,
  onCharacterChange,
  isDisabled = false
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="character-selector">
      <div className="character-selector-header">
        <div className="selected-character-info" onClick={() => setIsExpanded(!isExpanded)}>
          <span className="character-avatar">{selectedCharacter.avatar}</span>
          <div className="character-details">
            <div className="character-name">{selectedCharacter.name}</div>
            <div className="character-title">{selectedCharacter.title}</div>
          </div>
          <button className="expand-button" disabled={isDisabled}>
            <svg 
              className={`expand-icon ${isExpanded ? 'expanded' : ''}`} 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none"
            >
              <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      
      {isExpanded && (
        <div className="character-options">
          <div className="options-header">
            <h4>Choose your conversation partner</h4>
          </div>
          {require('../types/character').CHARACTERS.map((character: Character) => (
            <button
              key={character.id}
              className={`character-option ${selectedCharacter.id === character.id ? 'selected' : ''}`}
              onClick={() => {
                onCharacterChange(character);
                setIsExpanded(false);
              }}
              disabled={isDisabled}
              style={{ '--character-color': character.color } as React.CSSProperties}
            >
              <span className="option-avatar">{character.avatar}</span>
              <div className="option-details">
                <div className="option-name">{character.name}</div>
                <div className="option-title">{character.title}</div>
                <div className="option-description">{character.description}</div>
              </div>
              {selectedCharacter.id === character.id && (
                <div className="selected-indicator">✓</div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CharacterSelector;
