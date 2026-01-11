
import React from 'react';
import { DailySummaryData, Condition } from '../types';
import { weatherIconMap } from '../constants';

interface DailySummaryProps {
  summary: DailySummaryData;
  locationName: string;
}

const PeriodForecast: React.FC<{ period: string; condition: Condition }> = ({ period, condition }) => {
  const Icon = weatherIconMap[condition] || weatherIconMap.Sunny;
  return (
    <div className="flex flex-col items-center space-y-1 text-center">
      <Icon className="w-8 h-8 text-yellow-500" />
      <span className="text-sm text-gray-200">{period}</span>
    </div>
  );
};

const DailySummary: React.FC<DailySummaryProps> = ({ summary, locationName }) => {
  const today = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

  return (
    <div className="bg-white/10 rounded-lg p-4 space-y-4">
      <div className="text-center">
        <h1 className="text-lg font-bold text-white">Previsão do tempo Hoje {today}</h1>
        <p className="text-sky-300 font-semibold">{locationName}</p>
      </div>
      <p className="text-center text-gray-200">{summary.description}</p>
      <div className="flex justify-around items-center pt-2">
        <PeriodForecast period="Madrugada" condition={summary.dawn} />
        <PeriodForecast period="Manhã" condition={summary.morning} />
        <PeriodForecast period="Tarde" condition={summary.afternoon} />
        <PeriodForecast period="Noite" condition={summary.night} />
      </div>
    </div>
  );
};

export default DailySummary;
