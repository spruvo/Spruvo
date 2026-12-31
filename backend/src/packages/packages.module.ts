import { Module } from '@nestjs/common';
import { PackagesController } from './packages.controller.js';
import { PackagesService } from './packages.service.js';

@Module({
  imports: [],
  controllers: [PackagesController],
  providers: [PackagesService],
})

export class PackagesModule {}
