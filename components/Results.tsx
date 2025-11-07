import React from 'react';
import RadarChartComponent from './RadarChartComponent';
import { AssessmentResult, NISTPillar } from '../types';

interface ResultsProps {
  scores: AssessmentResult[];
  onRetake: () => void;
}

const pillarDescriptions: Record<NISTPillar, string> = {
    [NISTPillar.Identify]: "Your ability to understand and manage cybersecurity risks to your AI systems, assets, and data.",
    [NISTPillar.Protect]: "The effectiveness of safeguards you have in place to protect your AI services and data.",
    [NISTPillar.Detect]: "Your capability to discover and identify AI-related security events and threats in a timely manner.",
    [NISTPillar.Respond]: "Your readiness to take appropriate action once an AI security incident is detected.",
    [NISTPillar.Recover]: "Your capacity to restore AI systems and services affected by a security incident and build resilience."
};

const ScoreCard: React.FC<{ result: AssessmentResult }> = ({ result }) => {
    const scorePercentage = (result.score / result.fullMark) * 100;
    let bgColor = 'bg-red-500/20';
    let textColor = 'text-red-400';
    if (scorePercentage >= 80) {
        bgColor = 'bg-green-500/20';
        textColor = 'text-green-400';
    } else if (scorePercentage >= 50) {
        bgColor = 'bg-yellow-500/20';
        textColor = 'text-yellow-400';
    }

    return (
        <div className={`bg-surface p-4 rounded-lg shadow-md ${bgColor}`}>
            <h3 className="font-bold text-lg text-text-primary">{result.subject}</h3>
            <p className="text-sm text-text-secondary mt-1">{pillarDescriptions[result.subject as NISTPillar]}</p>
            <div className="mt-3 flex items-center justify-between">
                <span className="text-2xl font-bold text-text-primary">{result.score.toFixed(2)} / {result.fullMark}</span>
                <span className={`font-semibold px-2 py-1 rounded-md text-sm ${textColor}`}>
                    {scorePercentage.toFixed(0)}%
                </span>
            </div>
        </div>
    );
};


const Results: React.FC<ResultsProps> = ({ scores, onRetake }) => {

  const generateSummary = (overallScore: number): string => {
    if (overallScore < 2) {
      return "Initial Stages: Your organization is in the early phase of establishing AI security practices. Foundational controls appear to be inconsistent or ad-hoc, indicating significant room for improvement across all domains.";
    } else if (overallScore < 3.5) {
      return "Developing: Your organization has started implementing some AI security controls, but these practices may not be standardized or consistently applied. Focus on documenting processes and ensuring broader adoption.";
    } else if (overallScore < 4.5) {
      return "Mature: Your organization has a well-defined and managed AI security program. Practices are consistent, documented, and regularly measured. The next step is to focus on proactive optimization and continuous improvement.";
    } else {
      return "Optimizing: Your organization demonstrates a proactive and advanced AI security posture. Your program is continuously improving and adapting to the evolving threat landscape, serving as a benchmark for excellence.";
    }
  };
  
  const handleExport = () => {
    const overallScore = scores.reduce((sum, score) => sum + score.score, 0) / scores.length;
    const summary = generateSummary(overallScore);

    const headers = ['Pillar', 'Score', 'Full Mark'];
    const rows = scores.map(s => [s.subject, s.score.toFixed(2), s.fullMark]);

    let csvContent = "data:text/csv;charset=utf-8,";
    
    csvContent += "AI Security Posture Summary\n";
    csvContent += `"${summary}"\n\n`;
    csvContent += headers.join(',') + '\n';
    rows.forEach(rowArray => {
        csvContent += rowArray.join(',') + '\n';
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "ai_security_assessment_results.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-8 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
          Your AI Security Maturity Results
        </h1>
        <p className="text-lg text-text-secondary mt-2">Here's the breakdown of your assessment scores across the NIST pillars.</p>
      </div>

      <div className="bg-surface rounded-xl shadow-2xl p-4 md:p-8 mb-10">
        <RadarChartComponent data={scores} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {scores.map(score => (
          <ScoreCard key={score.subject} result={score} />
        ))}
      </div>

      <div className="text-center flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={onRetake}
          className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 w-full sm:w-auto"
        >
          Retake Assessment
        </button>
        <button
          onClick={handleExport}
          className="bg-primary text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-indigo-500/50 hover:bg-primary-hover transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
        >
          Export Results
        </button>
      </div>
    </div>
  );
};

export default Results;