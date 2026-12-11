import {
  AuthenticationRegistry,
  SessionCookieProvider,
  SessionRecord,
} from '@nestjs/authentication';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserSessionProvider extends SessionCookieProvider<{
  id: string;
}> {
  constructor(
    registry: AuthenticationRegistry,
    private readonly prismaService: PrismaService,
  ) {
    super();
    registry.registerProvider(this);
  }

  protected validate(
    session: SessionRecord,
  ):
    | { id: string }
    | Promise<{ id: string } | null | undefined>
    | null
    | undefined {
    return this.prismaService.orm.public.User.whereUnique({
      id: session.userId,
    }).first();
  }
}
