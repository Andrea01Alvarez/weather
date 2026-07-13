import { HttpService } from '@nestjs/axios';
import { Injectable, NotFoundException } from '@nestjs/common';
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
    const url = 'https://nominatim.openstreetmap.org/search';

    const weather = await firstValueFrom(
      this.httpService.get(url, {
        params: {
          q: city,
          limit: 1,
          format: 'json',
          adressdetails: 1,
        },
        headers: {
          'User-Agent': 'weather-app-hn',
        },
      }),
    );

    const results = weather.data;

    if (!results || results.length === 0) {
      throw new NotFoundException(`No se encontro la ciudad ${city}`);
    }

    const place = results[0];

    return {
      name: place.display_name,
      country: place.address?.country,
      latitude: parseFloat(place.lat),
      longitude: parseFloat(place.lon),
    };
  }

  async getForecast(latitude: number, longitude: number) {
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

    const {
      time,
      temperature_2m,
      relative_humidity_2m,
      rain,
      precipitation,
      precipitation_probability,
      cloud_cover_low,
      cloud_cover_high,
      visibility,
      uv_index,
      snowfall,
      is_day,
      sunshine_duration,
      weather_code,
    } = forecast.data.hourly;

    const hourlyToday = {
      time: time.slice(0, 24),
      temperature_2m: temperature_2m.slice(0, 24),
      relative_humidity_2m: relative_humidity_2m.slice(0, 24),
      rain: rain.slice(0, 24),
      precipitation: precipitation.slice(0, 24),
      precipitation_probability: precipitation_probability.slice(0, 24),
      cloud_cover_low: cloud_cover_low.slice(0, 24),
      cloud_cover_high: cloud_cover_high.slice(0, 24),
      visibility: visibility.slice(0, 24),
      uv_index: uv_index.slice(0, 24),
      snowfall: snowfall.slice(0, 24),
      is_day: is_day.slice(0, 24),
      sunshine_duration: sunshine_duration.slice(0, 24),
      weather_code: weather_code.slice(0, 24),
    };

    const dataWetaher = forecast.data;
    console.log(dataWetaher);

    const data = {
      current: dataWetaher.current,
      hourly: hourlyToday,
      daily: dataWetaher.daily,
    };

    return {
      data,
    };
  }
}
