import { Injectable } from '@nestjs/common';

@Injectable()
export class WeatherService {
  create() {
    return 'This action adds a new weather';
  }

  findAll() {
    return `This action returns all weather`;
  }

  findOne(id: number) {
    return `This action returns a #${id} weather`;
  }

  update() {
    return `This action updates a # weather`;
  }

  remove(id: number) {
    return `This action removes a #${id} weather`;
  }
}
