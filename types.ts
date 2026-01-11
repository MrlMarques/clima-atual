
export type Condition = 'Sunny' | 'PartlyCloudy' | 'Cloudy' | 'Rain' | 'ClearNight' | 'CloudyNight';

export type ActiveTab = 'Temperatura' | 'Chuva' | 'Vento' | 'Umidade';

export interface DailySummaryData {
  description: string;
  dawn: Condition;
  morning: Condition;
  afternoon: Condition;
  night: Condition;
}

export interface HourlyDataPoint {
  time: string;
  temperature: number;
  rainProbability: number;
  windSpeed: number;
  humidity: number;
  condition: Condition;
}

export interface WeatherDetails {
  temperature: { min: number; max: number };
  rain: { probability: number; volume: number };
  wind: { speed: number; direction: string };
  humidity: { min: number; max: number };
  sun: { sunrise: string; sunset: string };
}

export interface WeatherData {
  locationName: string;
  dailySummary: DailySummaryData;
  hourlyForecast: HourlyDataPoint[];
  details: WeatherDetails;
}
