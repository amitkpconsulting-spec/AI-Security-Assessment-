
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { AssessmentResult } from '../types';

interface RadarChartComponentProps {
  data: AssessmentResult[];
}

const RadarChartComponent: React.FC<RadarChartComponentProps> = ({ data }) => {
  return (
    <div className="w-full h-80 md:h-96">
        <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <defs>
                    <radialGradient id="colorUv">
                        <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                    </radialGradient>
                </defs>
                <PolarGrid stroke="#4B5563" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#D1D5DB', fontSize: 14 }} />
                <PolarRadiusAxis angle={30} domain={[0, 5]} tickCount={6} tick={{ fill: 'transparent' }} />
                <Radar 
                  name="Maturity Score" 
                  dataKey="score" 
                  stroke="#6366F1" 
                  fill="#6366F1" 
                  fillOpacity={0.6} 
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    borderColor: '#4B5563',
                    color: '#F9FAFB'
                  }}
                  labelStyle={{ color: '#9CA3AF' }}
                />
                <Legend wrapperStyle={{ color: '#F9FAFB' }} />
            </RadarChart>
        </ResponsiveContainer>
    </div>
  );
};

export default RadarChartComponent;
