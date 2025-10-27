import { useState, useEffect, useRef } from 'react';
import { observer } from 'mobx-react-lite';
import { useInjection } from 'inversify-react';
import { EvaluationSkill } from '../../managers/api/models/evaluation-skill';
import { useQuery } from '@tanstack/react-query';
import { SnackbarService } from '../../services/snackbar/snackbar-service';
import { useDebounce } from "@uidotdev/usehooks";
import { SkillChip } from './SkillChip';

// Define a pleasant color palette
const SKILL_COLORS = [
  'bg-blue-100 text-blue-800',    // Blue
  'bg-green-100 text-green-800',  // Green
  'bg-yellow-100 text-yellow-800',// Yellow
  'bg-red-100 text-red-800',      // Red
  'bg-purple-100 text-purple-800',// Purple
  'bg-pink-100 text-pink-800',    // Pink
  'bg-indigo-100 text-indigo-800',// Indigo
  'bg-teal-100 text-teal-800',    // Teal
] as const;

// Simple hash function to convert string to number
function stringToHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

// Get color class for a skill name
function getSkillColor(skillName: string): string {
  const hash = stringToHash(skillName);
  const colorIndex = hash % SKILL_COLORS.length;
  return SKILL_COLORS[colorIndex];
}

type GetSkills = () => Promise<{ items: EvaluationSkill[] }>
interface SkillsInputProps {
  skills: EvaluationSkill[];
  getSkills: GetSkills;
  onAddSkill: (skill: EvaluationSkill) => void;
  onRemoveSkill: (skillName: string) => void;
}

function useSuggestedSkills(input: string, getSkills: GetSkills) {
  const searchInput = useDebounce(input, 200)

  return useQuery({
    queryKey: ['skills', searchInput],
    queryFn: () => getSkills(),
    enabled: !!searchInput,
  })
}

type AddSkillState = {
  isAdding: boolean
  inputValue: string
}


function addSkillClearState() {
  return { isAdding: false, inputValue: '' }
}

function addSkillStartState(inputValue: string = '') {
  return { isAdding: true, inputValue: inputValue }
}

export const SkillsInput = observer(({ 
  skills, 
  onAddSkill, 
  onRemoveSkill,
  getSkills
}: SkillsInputProps) => {
  const [addSkillState, setAddSkillState] = useState<AddSkillState>(addSkillClearState());
  const inputRef = useRef<HTMLInputElement>(null);
  const snackbarService = useInjection(SnackbarService)

  const startAddSkill = (inputValue: string = '') => {
    setAddSkillState(addSkillStartState(inputValue));
  }

  const finishAddSkill = () => {
    setAddSkillState(addSkillClearState());
  }

  const inputValue = addSkillState.inputValue
  const showSuggestions = addSkillState.isAdding

  useEffect(() => {
    if (addSkillState.isAdding) {
      inputRef.current?.focus();
    } else {
      inputRef.current?.blur();
    }
  }, [addSkillState.isAdding])

  const { data: skillSuggestions, error } = useSuggestedSkills(inputValue, getSkills)
  useEffect(() => {
    if (error) {
      snackbarService.error('Failed to load skills')
    }
  }, [error])

  let suggestions = skillSuggestions?.items ?? []
  suggestions = suggestions.filter(skill => 
    skill.name.toLowerCase().includes(inputValue.toLowerCase()) &&
    !skills.some((candidate) => candidate.name === skill.name)
  )

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddSkillState(addSkillStartState(e.target.value));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      onAddSkill({ id: 0, name: inputValue.trim() });
      inputRef.current?.blur();
      finishAddSkill()
    } else if (e.key === 'Escape') {
      finishAddSkill()
    }
  };

  const handleSuggestionClick = (skill: EvaluationSkill) => {
    onAddSkill(skill);
    finishAddSkill()
    inputRef.current?.blur();
  };

  const handleAddButtonClick = () => {
    startAddSkill()
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {skills.map(skill => (
          <SkillChip
            key={skill.id}
            skill={skill}
            onRemove={onRemoveSkill}
          />
        ))}
        {!addSkillState.isAdding ? (
          <button
            onClick={handleAddButtonClick}
            className="flex items-center justify-center w-8 h-8 bg-gray-100 text-gray-800 rounded-full hover:bg-gray-200"
          >
            +
          </button>
        ) : (
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onBlur={() => finishAddSkill()}
              className="input w-[150px] h-8 px-2 rounded-full"
              placeholder="Add skill..."
            />
            {showSuggestions && (
              <div className="absolute z-10 w-[200px] mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                {suggestions.length > 0 ? (
                  suggestions.map(skill => (
                    <div
                      key={skill.id}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onMouseDown={() => handleSuggestionClick(skill)}
                    >
                      <SkillChip skill={skill} />
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-2 text-secondary-500">No matching skills found</div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}); 