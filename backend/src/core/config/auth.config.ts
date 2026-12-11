import type {
  AuthenticationModuleForRootOptions,
  Duration,
} from '@nestjs/authentication';
import { ConfigService } from '@nestjs/config';

export function getAuthConfig(
  configService: ConfigService,
): AuthenticationModuleForRootOptions {
  return {
    session: {
      absoluteTtl: configService.getOrThrow<Duration>('SESSION_ABSOLUTE_TTL'),
      idleTtl: configService.getOrThrow<Duration>('SESSION_IDLE_TTL'),
      cookie: {
        secure: configService.getOrThrow<string>('NODE_ENV') === 'production',
      },
    },
  };
}
