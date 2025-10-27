import { EvaluationSkill } from '../../managers/api/models/evaluation-skill';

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

interface SkillChipProps {
  skill: EvaluationSkill;
  onRemove?: (skillName: string) => void;
  className?: string;
}

export const SkillChip = ({ skill, onRemove, className = '' }: SkillChipProps) => {
  return (
    <div
      className={`flex items-center gap-1 px-3 py-1 rounded-full ${getSkillColor(skill.name)} ${className}`}
    >
      <span>{skill.name}</span>
      {onRemove && (
        <button
          onClick={() => onRemove(skill.name)}
          className="hover:opacity-70"
        >
          ×
        </button>
      )}
    </div>
  );
}; 