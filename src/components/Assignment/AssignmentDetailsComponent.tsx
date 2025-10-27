import { observer } from "mobx-react-lite";
import { ChallengeAssignment, ChallengeAttempt, ChallengeAttemptStatus, ChallengeEvaluation } from "../../managers/api/models/assignment";


export const AssignmentDetails = observer(({ assignment }: { assignment: ChallengeAssignment }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-primary-900 mb-2">Description</h2>
            <p className="text-secondary-600">{assignment.challenge.description}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-primary-900 mb-2">Due Date</h2>
            <p className="text-secondary-600">
              {assignment.dueDate ? new Date(assignment.dueDate).toLocaleDateString() : 'No due date'}
            </p>
          </div>

          {assignment.challenge.skills && assignment.challenge.skills.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-primary-900 mb-2">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {assignment.challenge.skills.map((skill, index) => (
                  <div 
                    key={skill.id}
                    className="px-3 py-1 rounded-full text-sm"
                    style={{
                      backgroundColor: `hsl(${(index * 137.5) % 360}, 70%, 90%)`,
                      color: `hsl(${(index * 137.5) % 360}, 70%, 30%)`
                    }}
                  >
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  )
})

export interface AttemptsTabStore {
  attempts: ChallengeAttempt[]
  selectedAttempt: ChallengeAttempt | null
  canCreateNewAttempt: boolean
  createNewAttempt: () => void
  updateCurrentAttempt: (attempt: ChallengeAttempt) => void
}

export const AttemptTabs = observer(({ store }: { store: AttemptsTabStore }) => {
  const { attempts, selectedAttempt } = store;

  function onSelectAttempt(attempt: ChallengeAttempt) {
    store.updateCurrentAttempt(attempt);
  }

  const canCreateNewAttempt = store.canCreateNewAttempt;

  if (attempts.length === 0) return null;

  return (
    <div className="tabs tabs-border">
      {attempts.map((attempt: ChallengeAttempt, index: number) => (
        <a
          key={attempt.id}
          className={`tab ${selectedAttempt?.id === attempt.id ? 'tab-active' : ''}`}
          onClick={() => onSelectAttempt(attempt)}
        >
          Attempt {index + 1}
        </a>
      ))}
      {canCreateNewAttempt && (
        <a
          className="tab"
          onClick={() => store.createNewAttempt()}
        >
          <span className="flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </span>
        </a>
      )}
    </div>
  );
});


export const EvaluationInfo = ({ evaluation }: { evaluation: ChallengeEvaluation }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Score:</span>
          <span className="text-lg font-semibold text-primary-900">{evaluation.score}/100</span>
        </div>
        <div>
          <span className="text-sm font-medium">Feedback:</span>
          <p className="text-secondary-600 mt-1">{evaluation.feedback}</p>
        </div>
        { evaluation.privateComments ? 
          <div>
            <span className="text-sm font-medium">Private Comments:</span>
            <p className="text-secondary-600 mt-1">{evaluation.privateComments}</p>
          </div>
          : <></>
        }
        <div className="grid grid-cols-3 gap-4">
          <div>
            <span className="text-sm font-medium">Quality:</span>
            <p className="text-secondary-600 mt-1">{evaluation.quality}</p>
          </div>
          <div>
            <span className="text-sm font-medium">Functionality:</span>
            <p className="text-secondary-600 mt-1">{evaluation.functionality}</p>
          </div>
          <div>
            <span className="text-sm font-medium">Readability:</span>
            <p className="text-secondary-600 mt-1">{evaluation.readability}</p>
          </div>
        </div>
        {evaluation.skills && evaluation.skills.evaluations.length > 0 && (
          <div>
            <span className="text-sm font-medium">Skills Evaluation:</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {evaluation.skills.evaluations.map((skill, index) => (
                <div 
                  key={index}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{
                    backgroundColor: `hsl(${(index * 137.5) % 360}, 70%, 90%)`,
                    color: `hsl(${(index * 137.5) % 360}, 70%, 30%)`
                  }}
                >
                  {skill.name} - {skill.level}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const AttemptInfo = ({ attempt }: { attempt: ChallengeAttempt | null }) => {
  if (!attempt) return null;

  const config = statusConfig[attempt.status];

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium">Status:</span>
      <span className={config.className}>{config.label}</span>
    </div>
  );
};

const statusConfig = {
  [ChallengeAttemptStatus.New]: {
    label: 'New',
    className: 'badge badge-ghost',
  },
  [ChallengeAttemptStatus.Submitted]: {
    label: 'Submitted',
    className: 'badge badge-info',
  },
  [ChallengeAttemptStatus.Accepted]: {
    label: 'Accepted',
    className: 'badge badge-success',
  },
  [ChallengeAttemptStatus.Failed]: {
    label: 'Failed',
    className: 'badge badge-error',
  },
};