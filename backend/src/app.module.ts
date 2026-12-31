import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PackagesController } from './packages/packages.controller.js';
import { PackagesService } from './packages/packages.service.js';

@Module({
  imports: [],
  controllers: [AppController, PackagesController],
  providers: [AppService, PackagesService],
})
export class AppModule {}
