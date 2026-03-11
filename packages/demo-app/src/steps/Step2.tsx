import React, { useState } from 'react';
import { Input } from '../components/Input';
import { Chip } from '../components/Chip';
import { Button } from '../components/Button';
import { SurveyData } from '../types';
import './Step.scss';

interface Props {
  data: SurveyData;
  onNext: (updates: Partial<SurveyData>) => void;
  onBack: () => void;
}

export const Step2: React.FC<Props> = ({ data, onNext, onBack }) => {
  const [skillToTeach, setSkillToTeach] = useState(data.skillToTeach);
  const [skillToLearn, setSkillToLearn] = useState(data.skillToLearn);
  const [hasToolToLend, setHasToolToLend] = useState(data.hasToolToLend);
  const [toolDescription, setToolDescription] = useState(data.toolDescription);
  const [hasSpace, setHasSpace] = useState(data.hasSpace);
  const [spaceDescription, setSpaceDescription] = useState(data.spaceDescription);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!skillToTeach.trim()) e.skillToTeach = 'What can you teach?';
    if (!skillToLearn.trim()) e.skillToLearn = 'What do you want to learn?';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext({ skillToTeach, skillToLearn, hasToolToLend, toolDescription, hasSpace, spaceDescription });
  };

  return (
    <div className="step" data-testid="step-2">
      <div className="step__header">
        <span className="step__glyph">⬡</span>
        <h2 className="step__title">Skills & Resources</h2>
        <p className="step__subtitle">
          What can you offer, and what are you looking for?
          BonoboLab works on reciprocity — everyone brings something.
        </p>
      </div>

      <div className="step__fields">
        <Input
          label="A skill you can teach ◈"
          placeholder="Darkroom photography, woodworking, React..."
          value={skillToTeach}
          onChange={e => setSkillToTeach(e.target.value)}
          error={errors.skillToTeach}
          data-testid="input-skill-teach"
        />
        <Input
          label="A skill you want to learn △"
          placeholder="Ceramics, mixing music, cooking..."
          value={skillToLearn}
          onChange={e => setSkillToLearn(e.target.value)}
          error={errors.skillToLearn}
          data-testid="input-skill-learn"
        />

        <div className="step__toggle-group">
          <p className="step__toggle-label">Do you have a tool you'd lend to someone?</p>
          <div className="step__chips">
            <Chip label="Yes" glyph="◈" active={hasToolToLend} onClick={() => setHasToolToLend(true)} />
            <Chip label="No" active={!hasToolToLend} onClick={() => setHasToolToLend(false)} />
          </div>
          {hasToolToLend && (
            <Input
              label="Describe the tool"
              placeholder="DSLR camera, laser cutter, synthesizer..."
              value={toolDescription}
              onChange={e => setToolDescription(e.target.value)}
              data-testid="input-tool"
            />
          )}
        </div>

        <div className="step__toggle-group">
          <p className="step__toggle-label">Do you have a space or studio others could use?</p>
          <div className="step__chips">
            <Chip label="Yes" glyph="⬡" active={hasSpace} onClick={() => setHasSpace(true)} />
            <Chip label="No" active={!hasSpace} onClick={() => setHasSpace(false)} />
          </div>
          {hasSpace && (
            <Input
              label="Describe your space"
              placeholder="Home studio, workshop, darkroom..."
              value={spaceDescription}
              onChange={e => setSpaceDescription(e.target.value)}
              data-testid="input-space"
            />
          )}
        </div>
      </div>

      <div className="step__actions step__actions--row">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <Button onClick={handleNext} data-testid="btn-next">Continue →</Button>
      </div>
    </div>
  );
};
