
import React from 'react';
import {
  Radar, RadarChart, PolarGrid, 
  PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer
} from 'recharts';
import { QuizScores } from '../types';

interface Props {
  scores: QuizScores;
}

const ScoreChart: React.FC<Props> = ({ scores }) => {
  const data = [
    { subject: 'S/I (犠牲/介入)', A: Math.abs(scores.S_I) },
    { subject: 'O/S (客体/構造)', A: Math.abs(scores.O_S) },
    { subject: 'D/C (決断/文脈)', A: Math.abs(scores.D_C) },
    { subject: 'F/R (完了/反復)', A: Math.abs(scores.F_R) },
    { subject: 'A/E (愛着/存在)', A: Math.abs(scores.A_E) },
  ];

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 'bold' }} />
          <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
          <Radar
            name="Score"
            dataKey="A"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreChart;
