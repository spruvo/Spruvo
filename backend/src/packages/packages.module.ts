import { Module } from '@nestjs/common';
import { PackagesController } from './packages.controller.js';
import { PackagesService } from './packages.service.js';
import { PackageUploadParser } from './package-upload.parser.js';

@Module({
  imports: [],
  controllers: [PackagesController],
  providers: [PackagesService, PackageUploadParser],
})
export class PackagesModule {}
