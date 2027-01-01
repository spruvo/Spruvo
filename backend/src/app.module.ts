import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PackagesModule } from './packages/packages.module.js';

@Module({
  imports: [PackagesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
