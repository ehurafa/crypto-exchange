import 'reflect-metadata';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { expect, test } from 'vitest';
import { AppModule } from '../dist/app.module.js';
import { HealthController } from '../dist/health.controller.js';
import { HealthService } from '../dist/health.service.js';

test('GET /health resolves its provider through the real Nest container', async () => {
  expect(Reflect.getMetadata('design:paramtypes', HealthController)).toEqual([
    HealthService,
  ]);
  const module = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();
  const app = module.createNestApplication({ logger: false });

  try {
    await app.listen(0, '127.0.0.1');
    expect(module.get(HealthService)).toBeInstanceOf(HealthService);
    await request(app.getHttpServer())
      .get('/health')
      .timeout({ response: 2000, deadline: 4000 })
      .expect(200)
      .expect('Content-Type', /application\/json/)
      .expect({ status: 'ok' });
  } finally {
    await app.close();
  }
});

test('rejects a controller whose provider is missing', async () => {
  await expect(
    Test.createTestingModule({ controllers: [HealthController] }).compile(),
  ).rejects.toThrow(/HealthService/);
});
