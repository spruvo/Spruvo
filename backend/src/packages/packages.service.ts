import { Injectable } from '@nestjs/common';

@Injectable()
export class PackagesService {
  showNotAvailable(): string {
    return 'Selected API is not available at the moment.';
  }
}
