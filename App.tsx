import React, { useState, useCallback } from 'react';
import Introduction from './components/Introduction';
import Questionnaire from './components/Questionnaire';
import Results from './components/Results';
import Welcome from './components/Welcome';
import { ASSESSMENT_QUESTIONS, NIST_PILLARS } from './constants';
import { AssessmentResult } from './types';

type AppState = 'intro' | 'welcome' | 'assessment' | 'results';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('intro');
  const [answers, setAnswers] = useState<Map<string, number>>(new Map());
  const [scores, setScores] = useState<AssessmentResult[]>([]);

  const handleStartIntro = useCallback(() => {
    setAppState('welcome');
  }, []);

  const handleStartAssessment = useCallback(() => {
    setAppState('assessment');
  }, []);
  
  const handleBackToIntro = useCallback(() => {
    setAppState('intro');
  }, []);

  const handleAnswer = useCallback((questionId: string, level: number) => {
    setAnswers(prevAnswers => new Map(prevAnswers).set(questionId, level));
  }, []);

  const handleSubmit = useCallback(() => {
    const newScores: AssessmentResult[] = NIST_PILLARS.map(pillar => {
      const pillarQuestions = ASSESSMENT_QUESTIONS.filter(q => q.category === pillar);
      const totalScore = pillarQuestions.reduce((sum, q) => {
        return sum + (answers.get(q.id) || 0);
      }, 0);
      const averageScore = totalScore / pillarQuestions.length;
      
      return {
        subject: pillar,
        score: isNaN(averageScore) ? 0 : averageScore,
        fullMark: 5,
      };
    });
    setScores(newScores);
    setAppState('results');
  }, [answers]);

  const handleRetake = useCallback(() => {
    setAnswers(new Map());
    setScores([]);
    setAppState('intro');
  }, []);

  const renderContent = () => {
    switch (appState) {
      case 'intro':
        return <Introduction onStart={handleStartIntro} />;
      case 'welcome':
        return <Welcome onContinue={handleStartAssessment} onBack={handleBackToIntro} />;
      case 'assessment':
        return <Questionnaire answers={answers} onAnswer={handleAnswer} onSubmit={handleSubmit} />;
      case 'results':
        return <Results scores={scores} onRetake={handleRetake} />;
      default:
        return <Introduction onStart={handleStartIntro} />;
    }
  };

  return (
    <main className="min-h-screen">
      {renderContent()}
    </main>
  );
};

export default App;
