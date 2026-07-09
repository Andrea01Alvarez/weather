import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class WeatherService {
  constructor(private readonly httpService: HttpService) {}

  async getWeatherCity(city: string) {
    const dataCity = await this.getCity(city);
    const dataForecast = await this.getForecast(
      dataCity.latitude,
      dataCity.longitude,
    );

    return {
      city: dataCity.name,
      country: dataCity.country,
      latitude: dataCity.latitude,
      longitude: dataCity.longitude,
      forecast: dataForecast.data,
    };
  }

  private async getCity(city: string) {
    const url = 'https://geocoding-api.open-meteo.com/v1/search';

    const weather = await firstValueFrom(
      this.httpService.get(url, {
        params: {
          name: city,
          count: 1,
          language: 'en',
          format: 'json',
        },
      }),
    );

    const results = weather.data.results;

    if (!results || results.length === 0) {
      throw new Error(`No se encontro la ciudad ${city}`);
    }

    const place = results[0];

    return {
      latitude: place.latitude,
      longitude: place.longitude,
      name: place.name,
      country: place.country,
    };
  }

  private async getForecast(latitude: number, longitude: number) {
    const url = 'https://api.open-meteo.com/v1/forecast';

    const forecast = await firstValueFrom(
      this.httpService.get(url, {
        params: {
          latitude,
          longitude,
          hourly:
            'temperature_2m,relative_humidity_2m,rain,precipitation,precipitation_probability,cloud_cover_low,cloud_cover_high,visibility,uv_index,snowfall,is_day,sunshine_duration,weather_code',
          daily:
            'sunrise,sunset,daylight_duration,sunshine_duration,uv_index_max,weather_code,temperature_2m_max,temperature_2m_min',
          current:
            'temperature_2m,is_day,rain,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,relative_humidity_2m,weather_code,apparent_temperature,surface_pressure',
          timezone: 'auto',
        },
      }),
    );

    const dataWetaher = forecast.data;
    console.log(dataWetaher);

    const data = {
      current: dataWetaher.current,
      hourly: dataWetaher.hourly,
      daily: dataWetaher.daily,
    };

    return {
      data,
    };
  }
}
