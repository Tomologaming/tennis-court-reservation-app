import axios from 'axios';
import { prisma } from '../index';

interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
}

export const getWeather = async (): Promise<WeatherData> => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/2.5/weather`,
      {
        params: {
          lat: process.env.WEATHER_LAT || '52.52',
          lon: process.env.WEATHER_LON || '13.405',
          appid: process.env.WEATHER_API_KEY,
          units: 'metric',
        },
      }
    );

    const data = response.data;
    const weatherData: WeatherData = {
      temperature: data.main.temp,
      condition: data.weather[0].main,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
    };

    // Cache weather data
    await prisma.weatherCache.create({
      data: {
        date: new Date(),
        ...weatherData,
      },
    });

    return weatherData;
  } catch (error) {
    console.error('Failed to fetch weather:', error);
    throw error;
  }
};

export const getCachedWeather = async (date: Date): Promise<WeatherData | null> => {
  try {
    const cached = await prisma.weatherCache.findFirst({
      where: {
        date: {
          gte: new Date(date.toDateString()),
          lt: new Date(new Date(date).setDate(date.getDate() + 1)),
        },
      },
    });

    return cached
      ? {
          temperature: cached.temperature,
          condition: cached.condition,
          humidity: cached.humidity,
          windSpeed: cached.windSpeed,
        }
      : null;
  } catch (error) {
    console.error('Failed to get cached weather:', error);
    return null;
  }
};
