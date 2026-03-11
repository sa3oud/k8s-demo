import React, { useEffect, useState } from 'react';
import { SurveyData } from '../types';
import './Step.scss';
import './Step4.scss';

interface Props {
  data: SurveyData;
}

// API URL — in K8s, the API service is reachable via its service name
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const Step4: React.FC<Props> = ({ data }) => {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const submit = async () => {
      try {
        const res = await fetch(`${API_URL}/api/results`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (res.ok) {
          setSubmitted(true);
        } else {
          setError('Could not save results.');
        }
      } catch (e) {
        // API might not be running locally — non-fatal
        setError('API offline — results not saved.');
      }
    };
    submit();
  }, []);

  return (
    <div className="step step--center" data-testid="step-4">
      <div className="thankyou">
        <div className="thankyou__glyph" aria-hidden="true">◈</div>
        <h2 className="thankyou__title">Thank you, {data.name}.</h2>
        <p className="thankyou__subtitle">
          Your answers help us shape a space where people in {data.city} can
          genuinely connect — to trade skills, share tools, and build together.
        </p>

        <div className="thankyou__code">
          <p className="thankyou__code-label">Your Fortuna Code</p>
          <p className="thankyou__code-value" data-testid="fortuna-code">
            {data.fortunaCode}
          </p>
          <p className="thankyou__code-hint">
            {submitted
              ? '✦ Registered — use this when BonoboLab opens.'
              : error
              ? `◇ ${error}`
              : '◈ Registering your code...'}
          </p>
        </div>

        <div className="thankyou__summary">
          <div className="thankyou__tag">◈ {data.skillToTeach}</div>
          <div className="thankyou__tag">△ {data.skillToLearn}</div>
          {data.hasToolToLend && (
            <div className="thankyou__tag">⟁ {data.toolDescription}</div>
          )}
          {data.hasSpace && (
            <div className="thankyou__tag">⬡ {data.spaceDescription}</div>
          )}
        </div>
      </div>
    </div>
  );
};
