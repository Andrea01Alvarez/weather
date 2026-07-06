import { Controller } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Controller('weather')
export class WeatherController {
  constructor(private readonly httpService: HttpService) {}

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
}
