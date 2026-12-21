import 'reflect-metadata';
import { ConsoleLogger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ShutdownObserver } from './shutdown-observer.js';

export async function createApp(logger: ConsoleLogger) {
  const app = await NestFactory.create(
    {
      module: AppModule,
      providers: [
        { provide: ConsoleLogger, useValue: logger },
        ShutdownObserver,
      ],
    },
    // Framework exceptions may contain input values. Emit only our allowlisted
    // operational events through the native JSON ConsoleLogger instead.
    { logger: false, abortOnError: false },
  );
  app.enableShutdownHooks(['SIGTERM', 'SIGINT']);
  return app;
}
