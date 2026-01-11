
import React, { useState, useEffect, useCallback } from 'react';
import { WeatherData, ActiveTab } from './types';
import { fetchWeatherData } from './services/geminiService';
import Loader from './components/Loader';
import ErrorDisplay from './components/ErrorDisplay';
import DailySummary from './components/DailySummary';
import HourlyForecastChart from './components/HourlyForecastChart';
import CurrentWeatherDetails from './components/CurrentWeatherDetails';
import Tabs from './components/Tabs';
import { backgroundImages } from './constants';

const App: React.FC = () => {
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('Temperatura');
  const [backgroundImage, setBackgroundImage] = useState<string>('');

  const getLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
          setError(null);
        },
        () => {
          setError('Não foi possível obter a localização. Por favor, habilite a permissão de localização no seu navegador.');
          setLoading(false);
        }
      );
    } else {
      setError('Geolocalização não é suportada por este navegador.');
      setLoading(false);
    }
  }, []);

  const getWeatherData = useCallback(async (lat: number, lon: number) => {
    try {
      setLoading(true);
      const data = await fetchWeatherData(lat, lon);
      setWeatherData(data);
    } catch (err) {
      setError('Não foi possível buscar os dados do tempo. Tente novamente mais tarde.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);
  
  useEffect(() => {
    getLocation();
  }, [getLocation]);

  useEffect(() => {
    if (location) {
      getWeatherData(location.lat, location.lon);
    }
  }, [location, getWeatherData]);

  useEffect(() => {
    if (weatherData && weatherData.hourlyForecast && weatherData.hourlyForecast.length > 0) {
      const currentCondition = weatherData.hourlyForecast[0].condition;
      setBackgroundImage(backgroundImages[currentCondition] || backgroundImages['Cloudy']);
    }
  }, [weatherData]);

  const renderContent = () => {
    if (loading) {
      return <Loader />;
    }
    if (error) {
      return <ErrorDisplay message={error} onRetry={getLocation} />;
    }
    if (weatherData) {
      return (
        <div className="flex flex-col h-full">
          <main className="flex-grow p-4 space-y-6 overflow-y-auto">
            <DailySummary summary={weatherData.dailySummary} locationName={weatherData.locationName} />
            <HourlyForecastChart data={weatherData.hourlyForecast} activeTab={activeTab} />
            <CurrentWeatherDetails details={weatherData.details} />
          </main>
          <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      );
    }
    return null;
  };

  return (
    <div 
      className="min-h-screen bg-gray-50 font-sans antialiased text-gray-800 bg-cover bg-center transition-all duration-1000"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="max-w-md mx-auto bg-black/30 backdrop-blur-xl shadow-lg h-screen flex flex-col">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
