import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthResolver } from './auth.resolver.js';
import { AuthenticationModule } from '@nestjs/authentication';
import { getAuthConfig } from '../../core/config/auth.config.js';
import { ConfigService } from '@nestjs/config';
import { UserSessionProvider } from './user-session.provider.js';
import { RedisSessionStore } from '../../shared/stores/session-store.js';

@Module({
  imports: [
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: getAuthConfig,
    }),
  ],
  providers: [
    AuthResolver,
    AuthService,
    RedisSessionStore,
    UserSessionProvider,
  ],
})
export class AuthModule {}
