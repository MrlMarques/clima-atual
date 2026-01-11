
import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Area, CartesianGrid } from 'recharts';
import { HourlyDataPoint, ActiveTab, Condition } from '../types';
import { tabDetails, weatherIconMap } from '../constants';

interface HourlyForecastChartProps {
  data: HourlyDataPoint[];
  activeTab: ActiveTab;
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const tabName = payload[0].name as ActiveTab;
    if (!tabDetails[tabName]) {
      return null;
    }
    const { unit } = tabDetails[tabName];
    return (
      <div className="bg-white p-2 border border-gray-200 rounded-lg shadow-lg text-gray-800">
        <p className="font-bold">{`${label}`}</p>
        <p className="text-sm" style={{ color: payload[0].color }}>{`${payload[0].name}: ${payload[0].value}${unit}`}</p>
      </div>
    );
  }
  return null;
};

// Function to determine icon color based on weather condition
const getIconColorClass = (condition: Condition): string => {
  switch (condition) {
    case 'Sunny':
      return 'text-yellow-500';
    case 'ClearNight':
    case 'CloudyNight':
      return 'text-indigo-400';
    default:
      return 'text-sky-500'; // For Cloudy, PartlyCloudy, Rain
  }
};

const HourlyForecastChart: React.FC<HourlyForecastChartProps> = ({ data, activeTab }) => {
  const { color, unit, dataKey } = tabDetails[activeTab];

  return (
    <div className="bg-white/10 rounded-lg p-4 space-y-4">
       <h2 className="text-lg font-bold text-white">Clima e previsão do tempo hora a hora</h2>
       <div style={{ width: '100%', height: 200 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.3} />
            <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#d1d5db' }} stroke="transparent" axisLine={false} tickLine={false} />
            <YAxis unit={unit} tick={{ fontSize: 12, fill: '#d1d5db' }} stroke="transparent" axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.1)' }}/>
            <defs>
              <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey={dataKey} stroke={color} fillOpacity={1} fill="url(#colorUv)" name={activeTab} />
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={2}
              dot={{ r: 4, fill: color, stroke: 'white', strokeWidth: 2 }}
              activeDot={{ r: 6 }} 
              name={activeTab}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-between overflow-x-auto pt-4 -mx-4 px-4 custom-scrollbar">
        {data.map((item, index) => {
          const Icon = weatherIconMap[item.condition];
          const colorClass = getIconColorClass(item.condition);
          return (
            <div key={index} className="flex flex-col items-center space-y-1 flex-shrink-0 w-14 text-center">
              <Icon className={`w-7 h-7 ${colorClass}`} />
              <span className="text-sm font-medium text-gray-200">{item.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HourlyForecastChart;
