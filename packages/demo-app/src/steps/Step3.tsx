import React, { useState } from 'react';
import { Chip } from '../components/Chip';
import { Button } from '../components/Button';
import { SurveyData } from '../types';
import './Step.scss';

interface Props {
  data: SurveyData;
  onNext: (updates: Partial<SurveyData>) => void;
  onBack: () => void;
}

const METHODS = [
  { label: 'Friends of friends', glyph: '◉' },
  { label: 'Social media', glyph: '◇' },
  { label: 'Events & meetups', glyph: '◎' },
  { label: 'Coworking spaces', glyph: '⬢' },
  { label: 'Online communities', glyph: '⬡' },
  { label: 'I don\'t really', glyph: '△' },
];

const CONTEXTS = [
  { label: 'Trade a skill', glyph: '◈' },
  { label: 'Borrow a tool', glyph: '⟁' },
  { label: 'Use a studio', glyph: '⬡' },
  { label: 'Work on a project', glyph: '△' },
  { label: 'Share an interest', glyph: '◎' },
  { label: 'All of the above', glyph: '✦' },
];

const FREQUENCIES = ['Once a week', 'A few times a month', 'Once a month', 'Rarely'];

export const Step3: React.FC<Props> = ({ data, onNext, onBack }) => {
  const [currentMethod, setCurrentMethod] = useState(data.currentMethod);
  const [openToStranger, setOpenToStranger] = useState(data.openToStranger);
  const [preferredContext, setPreferredContext] = useState<string[]>(data.preferredContext);
  const [frequency, setFrequency] = useState(data.frequency);

  const toggleContext = (label: string) => {
    setPreferredContext(prev =>
      prev.includes(label) ? prev.filter(c => c !== label) : [...prev, label]
    );
  };

  const handleNext = () => {
    onNext({ currentMethod, openToStranger, preferredContext, frequency });
  };

  return (
    <div className="step" data-testid="step-3">
      <div className="step__header">
        <span className="step__glyph">◎</span>
        <h2 className="step__title">How you connect now</h2>
        <p className="step__subtitle">
          We want to understand how people actually meet today —
          and what would make you comfortable meeting someone new.
        </p>
      </div>

      <div className="step__fields">
        <div className="step__toggle-group">
          <p className="step__toggle-label">How do you currently meet people with shared interests?</p>
          <div className="step__chips step__chips--wrap">
            {METHODS.map(m => (
              <Chip
                key={m.label}
                label={m.label}
                glyph={m.glyph}
                active={currentMethod === m.label}
                onClick={() => setCurrentMethod(m.label)}
              />
            ))}
          </div>
        </div>

        <div className="step__toggle-group">
          <p className="step__toggle-label">Would you meet someone you don't know to trade skills or share a space?</p>
          <div className="step__chips">
            <Chip label="Yes, absolutely" glyph="◈" active={openToStranger === true} onClick={() => setOpenToStranger(true)} />
            <Chip label="Maybe, with context" active={openToStranger === false} onClick={() => setOpenToStranger(false)} />
          </div>
        </div>

        <div className="step__toggle-group">
          <p className="step__toggle-label">What would you use BonoboLab for? (pick all that apply)</p>
          <div className="step__chips step__chips--wrap">
            {CONTEXTS.map(c => (
              <Chip
                key={c.label}
                label={c.label}
                glyph={c.glyph}
                active={preferredContext.includes(c.label)}
                onClick={() => toggleContext(c.label)}
              />
            ))}
          </div>
        </div>

        <div className="step__toggle-group">
          <p className="step__toggle-label">How often would you use it?</p>
          <div className="step__chips step__chips--wrap">
            {FREQUENCIES.map(f => (
              <Chip
                key={f}
                label={f}
                active={frequency === f}
                onClick={() => setFrequency(f)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="step__actions step__actions--row">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <Button onClick={handleNext} data-testid="btn-next">Submit ◈</Button>
      </div>
    </div>
  );
};
