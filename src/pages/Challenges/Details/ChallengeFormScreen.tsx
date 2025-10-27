import { useEffect, useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useInjection } from 'inversify-react';
import { useParams, useNavigate } from 'react-router';
import { ChallengesManager } from '../../../managers/challenges/challenges-manager';
import { SnackbarService } from '../../../services/snackbar/snackbar-service';
import { Button } from '@headlessui/react';
import { ChallengeFormStore } from './challenge-form-store';
import AppRoutes from '../../../routing/routes';
import FileEditor from '../../../components/FileEditor/FileEditor';
import { SkillsInput } from '../../../components/SkillsInput/SkillsInput';
import { EvaluationSkillsManager } from '../../../managers/evaluation-skills/evaluation-skills-manager';

export const ChallengeFormScreen = observer(() => {
  const challengesManager = useInjection(ChallengesManager);
  const snackbarService = useInjection(SnackbarService);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const skillsManager = useInjection(EvaluationSkillsManager);
  const store = useMemo(() => new ChallengeFormStore(
      id ? parseInt(id) : null, challengesManager, snackbarService, skillsManager
    ), 
    [id]
  );
  const editorStore = useMemo(() => store.editorStore, [store.state.challenge]);

  useEffect(() => {
    store.prepareChallenge()
  }, [id]);

  const handleSubmit = async () => {
    await store.saveChallenge()
    navigate(AppRoutes.CHALLENGES);
  };

  const { isLoading, challenge } = store.state;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-primary-900">
          {isEditMode ? 'Edit Challenge' : 'Create Challenge'}
        </h1>
        <Button
          className="p-2 bg-primary-500 text-white hover:bg-primary-600"
          onClick={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : isEditMode ? 'Update Challenge' : 'Create Challenge'}
        </Button>
      </div>
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">Name</label>
              <input
                type="text"
                value={challenge.name}
                onChange={(e) => store.state.challenge.name = e.target.value}
                className="input input-bordered w-full"
                placeholder="Enter challenge name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">Description</label>
              <textarea
                value={challenge.description}
                onChange={(e) => store.state.challenge.description = e.target.value}
                className="textarea textarea-bordered w-full"
                placeholder="Enter challenge description"
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">Evaluation Instructions</label>
              <textarea
                value={challenge.evaluationInstructions}
                onChange={(e) => store.state.challenge.evaluationInstructions = e.target.value}
                className="textarea textarea-bordered w-full"
                placeholder="Enter evaluation instructions"
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">Skills</label>
              <SkillsInput
                skills={challenge.skills}
                onAddSkill={(skill) => store.addSkill(skill)}
                onRemoveSkill={(skillName) => store.removeSkill(skillName)}
                getSkills={() => store.getSkills()}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col h-[600px] flex-1 mx-auto">
          <FileEditor store={editorStore} />
        </div>
      </div>
    </div>
  );
}); 