import React, { useState } from 'react';
import { Step1 } from './steps/Step1';
import { Step2 } from './steps/Step2';
import { Step3 } from './steps/Step3';
import { Step4 } from './steps/Step4';
import { ProgressBar } from './components/ProgressBar';
import { generateFortunaCode } from './hooks/useFortunaCode';
import { SurveyData, StepId } from './types';
import './App.scss';

const INITIAL: SurveyData = {
  name: '', city: '', occupation: '',
  skillToTeach: '', skillToLearn: '',
  hasToolToLend: false, toolDescription: '',
  hasSpace: false, spaceDescription: '',
  currentMethod: '', openToStranger: false,
  preferredContext: [], frequency: '',
  fortunaCode: '',
};

const TOTAL_STEPS = 3;

export default function App() {
  const [step, setStep] = useState<StepId>(1);
  const [data, setData] = useState<SurveyData>(INITIAL);

  const update = (updates: Partial<SurveyData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const next = (updates: Partial<SurveyData>) => {
    update(updates);
    if (step === 3) {
      update({ ...updates, fortunaCode: generateFortunaCode() });
      setStep(4);
    } else {
      setStep((step + 1) as StepId);
    }
  };

  const back = () => setStep((step - 1) as StepId);

  return (
    <div className="layout">
      <header className="layout__header">
        <span className="layout__logo">⬢ BonoboLab</span>
        {step < 4 && <ProgressBar current={step} total={TOTAL_STEPS} />}
      </header>

      <main className="layout__main">
        <div className="layout__card">
          {step === 1 && <Step1 data={data} onNext={next} />}
          {step === 2 && <Step2 data={data} onNext={next} onBack={back} />}
          {step === 3 && <Step3 data={data} onNext={next} onBack={back} />}
          {step === 4 && <Step4 data={data} />}
        </div>
      </main>

      <footer className="layout__footer">
        <span>◈ Shape your circle</span>
        <span>bonoboclub.nl</span>
      </footer>
    </div>
  );
}
