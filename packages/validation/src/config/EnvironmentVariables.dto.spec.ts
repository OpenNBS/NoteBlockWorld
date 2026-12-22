import { expect, it } from 'bun:test';

import {
  environmentVariablesSchema,
  validateEnv,
} from './EnvironmentVariables.dto';

it('keeps the mail settings and requires them', () => {
  const env = Object.fromEntries(
    Object.keys(environmentVariablesSchema.shape).map((key) => [key, '1h']),
  );
  env.NODE_ENV = 'production';

  expect(validateEnv(env)).toMatchObject({
    MAIL_TRANSPORT: '1h',
    MAIL_FROM: '1h',
  });

  delete env.MAIL_FROM;
  expect(() => validateEnv(env)).toThrow('MAIL_FROM');
});
