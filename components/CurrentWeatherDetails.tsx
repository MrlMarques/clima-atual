
import React from 'react';
import { WeatherDetails } from '../types';
import {
  TemperatureIcon,
  RainIcon,
  WindIcon,
  HumidityIcon,
  SunriseIcon,
  ArrowDownIcon,
  ArrowUpIcon,
} from '../constants';

interface CurrentWeatherDetailsProps {
  details: WeatherDetails;
}

const DetailItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}> = ({ icon, label, value }) => (
  <div className="flex items-center justify-between py-3 border-b border-white/20 last:border-b-0">
    <div className="flex items-center space-x-3">
      <div className="text-gray-300">{icon}</div>
      <span className="text-gray-200">{label}</span>
    </div>
    <div className="font-medium text-white">{value}</div>
  </div>
);

const CurrentWeatherDetails: React.FC<CurrentWeatherDetailsProps> = ({ details }) => {
  return (
    <div className="bg-white/10 rounded-lg p-4">
      <DetailItem
        icon={<TemperatureIcon className="w-5 h-5" />}
        label="Temperatura"
        value={
          <div className="flex items-center space-x-2">
            <ArrowDownIcon className="w-4 h-4 text-blue-500" />
            <span>{details.temperature.min}°</span>
            <ArrowUpIcon className="w-4 h-4 text-red-500" />
            <span>{details.temperature.max}°</span>
          </div>
        }
      />
      <DetailItem
        icon={<RainIcon className="w-5 h-5" />}
        label="Chuva"
        value={
          <span>
            {details.rain.volume}mm - {details.rain.probability}%
          </span>
        }
      />
      <DetailItem
        icon={<WindIcon className="w-5 h-5" />}
        label="Vento"
        value={
          <span>
            {details.wind.direction} - {details.wind.speed}km/h
          </span>
        }
      />
      <DetailItem
        icon={<HumidityIcon className="w-5 h-5" />}
        label="Umidade"
        value={
          <div className="flex items-center space-x-2">
            <ArrowDownIcon className="w-4 h-4 text-blue-500" />
            <span>{details.humidity.min}%</span>
            {/* FIX: Corrected component name from ArrowUp-Icon to ArrowUpIcon. */}
            <ArrowUpIcon className="w-4 h-4 text-red-500" />
            <span>{details.humidity.max}%</span>
          </div>
        }
      />
      <DetailItem
        icon={<SunriseIcon className="w-5 h-5" />}
        label="Sol"
        value={
          <div className="flex items-center space-x-2">
            <span>{details.sun.sunrise}</span>
            <SunriseIcon className="w-5 h-5 text-yellow-500" />
            <span>{details.sun.sunset}</span>
          </div>
        }
      />
    </div>
  );
};

export default CurrentWeatherDetails;
