import {
  ConsoleLogger,
  Injectable,
  type BeforeApplicationShutdown,
  type OnApplicationShutdown,
} from '@nestjs/common';

@Injectable()
export class ShutdownObserver
  implements BeforeApplicationShutdown, OnApplicationShutdown
{
  constructor(private readonly logger: ConsoleLogger) {}

  beforeApplicationShutdown(signal?: string): void {
    if (signal === 'SIGTERM' || signal === 'SIGINT') {
      this.logger.log({ event: 'API_SHUTDOWN_STARTED', signal }, 'Lifecycle');
    }
  }

  onApplicationShutdown(signal?: string): void {
    if (signal === 'SIGTERM' || signal === 'SIGINT') {
      this.logger.log({ event: 'API_SHUTDOWN_COMPLETED', signal }, 'Lifecycle');
    }
  }
}
