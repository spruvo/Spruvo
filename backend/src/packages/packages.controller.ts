import { Controller, HttpCode, Put } from '@nestjs/common';
import { PackagesService } from './packages.service.js';

@Controller()
export class PackagesController {
  constructor(private readonly packagesService: PackagesService) {}

  @Put('/:scope/:name/:version')
  @HttpCode(501)
  showNotAvailable(): string {
    return this.packagesService.showNotAvailable();
  }
}