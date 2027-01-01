import { BadRequestException } from '@nestjs/common';
import { type Request } from 'express';
import { Readable } from 'stream';
import { Busboy } from '@fastify/busboy';
import { pipeline } from 'stream/promises';

export class PackageUploadParser {
  async parseUpload(
    request: Request,
    handleArchive: (stream: Readable) => Promise<void>,
  ): Promise<void> {
    let busBoy: ReturnType<typeof Busboy>;
    let archivePromise: Promise<void> | undefined;
    let archiveStream: Readable | undefined;
    const contentType = request.headers['content-type'];

    if (!contentType) {
      throw new BadRequestException('Missing Content-Type');
    }

    try {
      busBoy = Busboy({
        headers: { 'content-type': contentType },
        isPartAFile: (fieldName, partContentType, fileName) => {
          const isSourceArchive =
            fieldName === 'source-archive' &&
            partContentType === 'application/zip';
          return (
            isSourceArchive ||
            fileName !== undefined ||
            partContentType === 'application/octet-stream'
          );
        },
      });
    } catch {
      throw new BadRequestException('Invalid multipart request');
    }

    let hasDuplicateArchive = false;

    busBoy.on('file', (fieldName, stream) => {
      console.log(fieldName);

      if (fieldName === 'source-archive') {
        if (archivePromise) {
          hasDuplicateArchive = true;
          stream.resume();
          return;
        }

        archiveStream = stream;

        archivePromise = handleArchive(stream);
        archivePromise.catch((error) => {
          busBoy.destroy(error);
        });
      } else {
        stream.resume();
      }
    });

    try {
      await pipeline(request, busBoy);
    } catch (error) {
      archiveStream?.destroy();

      if (archivePromise) {
        await Promise.allSettled([archivePromise]);
      }

      throw error;
    }

    if (!archivePromise) {
      throw new BadRequestException('Missing source-archive');
    }

    await archivePromise;

    if (hasDuplicateArchive) {
      throw new BadRequestException('Duplicate source-archive');
    }
  }
}
