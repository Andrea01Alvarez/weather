import { Controller, Get, Query } from '@nestjs/common';
import { WeatherService } from './weather.service';

@Controller('weather')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Get()
  allWeather(@Query('city') city: string) {
    return this.weatherService.getWeatherCity(city);
  }

  @Get('clima')
  allOneWeather(@Query('city') city: string) {
    return this.weatherService.getWeatherCity(city);
  }

  @Get('forecast')
  allForecast(
    @Query('latitude') latitude: string,
    @Query('longitude') longitude: string,
  ) {
    return this.weatherService.getForecast(
      parseFloat(latitude),
      parseFloat(longitude),
    );
  }
}
