import React, { useState } from 'react';
import { ASSESSMENT_QUESTIONS, MATURITY_LEVELS, NIST_PILLARS } from '../constants';
import { Question } from '../types';

interface QuestionnaireProps {
  answers: Map<string, number>;
  onAnswer: (questionId: string, level: number) => void;
  onSubmit: () => void;
}

const QuestionItem: React.FC<{
  question: Question;
  answer: number | undefined;
  onAnswer: (questionId: string, level: number) => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
}> = ({ question, answer, onAnswer, isExpanded, onToggleExpand }) => {
  return (
    <div className="bg-surface p-6 rounded-lg mb-6 shadow-md transition-all duration-300 overflow-hidden">
      <div className="flex justify-between items-start cursor-pointer" onClick={onToggleExpand}>
        <p className="text-lg font-medium text-text-primary mb-4 pr-4">{question.text}</p>
        <button
            className="text-sm text-indigo-400 hover:text-indigo-300 font-semibold whitespace-nowrap flex items-center gap-1"
            aria-expanded={isExpanded}
            aria-controls={`details-${question.id}`}
        >
            <span>{isExpanded ? 'Hide' : 'Learn More'}</span>
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
        </button>
      </div>
      
      <div 
        id={`details-${question.id}`} 
        className={`transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}
      >
        <div className="pt-2 pb-4">
          <div className="p-4 bg-background rounded-md border border-gray-700">
              <h4 className="font-bold text-indigo-300">Explanation</h4>
              <p className="text-sm text-text-secondary mt-1 mb-3">{question.explanation}</p>
              <h4 className="font-bold text-indigo-300">Example</h4>
              <p className="text-sm text-text-secondary mt-1">{question.example}</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {MATURITY_LEVELS.map((level) => (
          <label key={level.level} className="cursor-pointer">
            <input
              type="radio"
              name={question.id}
              value={level.level}
              checked={answer === level.level}
              onChange={() => onAnswer(question.id, level.level)}
              className="sr-only"
            />
            <div
              className={`p-3 text-center rounded-lg border-2 transition-all duration-200 h-full flex flex-col justify-center ${
                answer === level.level
                  ? 'bg-primary border-primary-hover text-white shadow-lg'
                  : 'bg-gray-700/50 border-gray-600 hover:border-gray-500'
              }`}
            >
              <span className="font-bold">{level.level}</span> - {level.title}
            </div>
          </label>
        ))}
      </div>
      {answer && (
         <p className="text-sm text-text-secondary mt-3 italic">
          {MATURITY_LEVELS.find(l => l.level === answer)?.description}
         </p>
      )}
    </div>
  );
};


const Questionnaire: React.FC<QuestionnaireProps> = ({ answers, onAnswer, onSubmit }) => {
  const [currentPillarIndex, setCurrentPillarIndex] = useState(0);
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);

  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const answeredQuestions = answers.size;
  const progress = (answeredQuestions / totalQuestions) * 100;

  const currentPillar = NIST_PILLARS[currentPillarIndex];
  const questionsForPillar = ASSESSMENT_QUESTIONS.filter(q => q.category === currentPillar);
  const allPillarQuestionsAnswered = questionsForPillar.every(q => answers.has(q.id));

  const handleNext = () => {
    if (currentPillarIndex < NIST_PILLARS.length - 1) {
      setCurrentPillarIndex(currentPillarIndex + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevious = () => {
    if (currentPillarIndex > 0) {
      setCurrentPillarIndex(currentPillarIndex - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleToggleExpand = (questionId: string) => {
    setExpandedQuestionId(prevId => (prevId === questionId ? null : questionId));
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8 animate-fade-in">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Security Assessment</h1>
        <p className="text-text-secondary text-lg">
            Step {currentPillarIndex + 1} of {NIST_PILLARS.length}: <span className="font-semibold text-text-primary">{currentPillar}</span>
        </p>
      </div>

      <div className="w-full bg-gray-700 rounded-full h-2.5 my-8">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="mb-12">
        {questionsForPillar.map((q) => (
          <QuestionItem
            key={q.id}
            question={q}
            answer={answers.get(q.id)}
            onAnswer={onAnswer}
            isExpanded={expandedQuestionId === q.id}
            onToggleExpand={() => handleToggleExpand(q.id)}
          />
        ))}
      </div>
      
      <div className="flex justify-between items-center mt-8">
        <button
          onClick={handlePrevious}
          disabled={currentPillarIndex === 0}
          className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        {currentPillarIndex < NIST_PILLARS.length - 1 ? (
          <button
            onClick={handleNext}
            disabled={!allPillarQuestionsAnswered}
            className={`text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform ${
              allPillarQuestionsAnswered
                ? 'bg-primary hover:bg-primary-hover shadow-indigo-500/50 hover:scale-105'
                : 'bg-gray-600 cursor-not-allowed'
            }`}
          >
            Next
          </button>
        ) : (
          <button
            onClick={onSubmit}
            disabled={!allPillarQuestionsAnswered}
            className={`text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform ${
              allPillarQuestionsAnswered
                ? 'bg-primary hover:bg-primary-hover shadow-indigo-500/50 hover:scale-105'
                : 'bg-gray-600 cursor-not-allowed'
            }`}
          >
            {answeredQuestions === totalQuestions ? 'View My Results' : 'Complete Assessment'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Questionnaire;