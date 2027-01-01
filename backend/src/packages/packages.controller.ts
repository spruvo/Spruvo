import { Controller, HttpCode, HttpStatus, Put, Req } from '@nestjs/common';
import type { Request } from 'express';
import { pipeline } from 'node:stream/promises';
import { mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createWriteStream } from 'node:fs';
import { Readable } from 'node:stream';
import { PackageUploadParser } from './package-upload.parser.js';

@Controller()
export class PackagesController {
  constructor(private readonly packageUploadParser: PackageUploadParser) {}

  @Put('/:scope/:name/:version')
  @HttpCode(HttpStatus.NOT_IMPLEMENTED)
  async showNotAvailable(@Req() request: Request): Promise<string> {
    const temporaryDirectoryPath = await this.createTemporaryDirectoryPath();

    try {
      await this.packageUploadParser.parseUpload(request, (stream) => {
        return this.saveFile(stream, temporaryDirectoryPath);
      });
    } finally {
      try {
        await this.clearTemporaryPath(temporaryDirectoryPath);
      } catch (cleanupError) {
        console.error('Failed to remove temporary directory', cleanupError);
      }
    }

    return 'Package publishing is not implemented yet';
  }

  async saveFile(stream: Readable, directoryPath: string): Promise<void> {
    const filePath = join(directoryPath, 'archive.zip');
    await pipeline(stream, createWriteStream(filePath));
    console.log(filePath);
  }

  async createTemporaryDirectoryPath(): Promise<string> {
    return await mkdtemp(join(tmpdir(), 'spruvo-'));
  }

  async clearTemporaryPath(temporaryDirectoryPath: string) {
    await rm(temporaryDirectoryPath, { recursive: true, force: true });
  }
}
