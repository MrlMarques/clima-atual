
import { GoogleGenAI, Type } from "@google/genai";
import { WeatherData } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const weatherSchema = {
  type: Type.OBJECT,
  properties: {
    locationName: { type: Type.STRING, description: "Nome da cidade e estado, ex: Taubaté (SP)" },
    dailySummary: {
      type: Type.OBJECT,
      properties: {
        description: { type: Type.STRING, description: "Breve descrição do tempo para o dia." },
        dawn: { type: Type.STRING, enum: ['Sunny', 'PartlyCloudy', 'Cloudy', 'Rain', 'ClearNight', 'CloudyNight'], description: "Condição do tempo na madrugada." },
        morning: { type: Type.STRING, enum: ['Sunny', 'PartlyCloudy', 'Cloudy', 'Rain', 'ClearNight', 'CloudyNight'], description: "Condição do tempo na manhã." },
        afternoon: { type: Type.STRING, enum: ['Sunny', 'PartlyCloudy', 'Cloudy', 'Rain', 'ClearNight', 'CloudyNight'], description: "Condição do tempo na tarde." },
        night: { type: Type.STRING, enum: ['Sunny', 'PartlyCloudy', 'Cloudy', 'Rain', 'ClearNight', 'CloudyNight'], description: "Condição do tempo na noite." },
      },
      required: ['description', 'dawn', 'morning', 'afternoon', 'night']
    },
    hourlyForecast: {
      type: Type.ARRAY,
      description: "Previsão para as próximas 15 horas, em intervalos de 2 horas.",
      items: {
        type: Type.OBJECT,
        properties: {
          time: { type: Type.STRING, description: "Hora da previsão, ex: '00h', '02h'" },
          temperature: { type: Type.NUMBER, description: "Temperatura em Celsius." },
          rainProbability: { type: Type.NUMBER, description: "Probabilidade de chuva em porcentagem." },
          windSpeed: { type: Type.NUMBER, description: "Velocidade do vento em km/h." },
          humidity: { type: Type.NUMBER, description: "Umidade relativa do ar em porcentagem." },
          condition: { type: Type.STRING, enum: ['Sunny', 'PartlyCloudy', 'Cloudy', 'Rain', 'ClearNight', 'CloudyNight'], description: "Condição visual do tempo." }
        },
        required: ['time', 'temperature', 'rainProbability', 'windSpeed', 'humidity', 'condition']
      }
    },
    details: {
      type: Type.OBJECT,
      properties: {
        temperature: {
          type: Type.OBJECT,
          properties: {
            min: { type: Type.NUMBER, description: "Temperatura mínima do dia." },
            max: { type: Type.NUMBER, description: "Temperatura máxima do dia." }
          },
          required: ['min', 'max']
        },
        rain: {
          type: Type.OBJECT,
          properties: {
            probability: { type: Type.NUMBER, description: "Probabilidade máxima de chuva no dia." },
            volume: { type: Type.NUMBER, description: "Volume de chuva esperado em mm." }
          },
          required: ['probability', 'volume']
        },
        wind: {
          type: Type.OBJECT,
          properties: {
            speed: { type: Type.NUMBER, description: "Velocidade média do vento em km/h." },
            direction: { type: Type.STRING, description: "Direção do vento, ex: 'NW'." }
          },
          required: ['speed', 'direction']
        },
        humidity: {
          type: Type.OBJECT,
          properties: {
            min: { type: Type.NUMBER, description: "Umidade mínima do dia." },
            max: { type: Type.NUMBER, description: "Umidade máxima do dia." }
          },
          required: ['min', 'max']
        },
        sun: {
          type: Type.OBJECT,
          properties: {
            sunrise: { type: Type.STRING, description: "Horário do nascer do sol, ex: '05:26'." },
            sunset: { type: Type.STRING, description: "Horário do pôr do sol, ex: '18:53'." }
          },
          required: ['sunrise', 'sunset']
        },
      },
      required: ['temperature', 'rain', 'wind', 'humidity', 'sun']
    },
  },
  required: ['locationName', 'dailySummary', 'hourlyForecast', 'details']
};

export const fetchWeatherData = async (lat: number, lon: number): Promise<WeatherData> => {
  const prompt = `Forneça a previsão do tempo completa e detalhada para a localização com latitude ${lat} e longitude ${lon}.
    O idioma da resposta deve ser português do Brasil.
    - O nome da localização deve ser a cidade e a sigla do estado.
    - A descrição do dia deve ser um resumo conciso.
    - A previsão horária deve cobrir as próximas 15 horas em intervalos de 2 horas.
    - As condições do tempo devem usar estritamente os valores do enum fornecido. 'Sunny' para ensolarado, 'PartlyCloudy' para parcialmente nublado, 'Cloudy' para nublado, 'Rain' para chuva, 'ClearNight' para noite limpa, 'CloudyNight' para noite nublada.
    - Os detalhes devem incluir valores numéricos precisos para todos os campos.
    - Siga estritamente o schema JSON fornecido.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: weatherSchema,
      temperature: 0.2
    },
  });

  const rawJson = response.text.trim();
  const data = JSON.parse(rawJson);

  // Gemini pode retornar um array, mesmo que o schema seja um objeto. Pegamos o primeiro item se for o caso.
  const weatherData = Array.isArray(data) ? data[0] : data;

  return weatherData as WeatherData;
};
