import React, { useState } from 'react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { SurveyData } from '../types';
import './Step.scss';

interface Props {
  data: SurveyData;
  onNext: (updates: Partial<SurveyData>) => void;
}

export const Step1: React.FC<Props> = ({ data, onNext }) => {
  const [name, setName] = useState(data.name);
  const [city, setCity] = useState(data.city);
  const [occupation, setOccupation] = useState(data.occupation);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Your name is required';
    if (!city.trim()) e.city = 'Your city is required';
    if (!occupation.trim()) e.occupation = 'Tell us what you do';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext({ name, city, occupation });
  };

  return (
    <div className="step" data-testid="step-1">
      <div className="step__header">
        <span className="step__glyph">◉</span>
        <h2 className="step__title">Who are you?</h2>
        <p className="step__subtitle">
          BonoboLab connects people who want to trade skills, share tools,
          and use each other's spaces. Let's start with the basics.
        </p>
      </div>

      <div className="step__fields">
        <Input
          label="Your name"
          placeholder="Aimar"
          value={name}
          onChange={e => setName(e.target.value)}
          error={errors.name}
          data-testid="input-name"
        />
        <Input
          label="Your city"
          placeholder="Amsterdam"
          value={city}
          onChange={e => setCity(e.target.value)}
          error={errors.city}
          data-testid="input-city"
        />
        <Input
          label="What do you do?"
          placeholder="Photographer, developer, musician..."
          value={occupation}
          onChange={e => setOccupation(e.target.value)}
          error={errors.occupation}
          helperText="Your craft, job, or main interest"
          data-testid="input-occupation"
        />
      </div>

      <div className="step__actions">
        <Button onClick={handleNext} fullWidth data-testid="btn-next">
          Continue →
        </Button>
      </div>
    </div>
  );
};
