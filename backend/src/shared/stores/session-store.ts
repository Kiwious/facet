import {
  AuthenticationStorage,
  type SessionRecord,
  type SessionStore,
} from '@nestjs/authentication';
import { Injectable } from '@nestjs/common';
import { RedisService } from '../../core/redis/redis.service.js';

@Injectable()
export class RedisSessionStore implements SessionStore {
  constructor(
    private readonly storage: AuthenticationStorage,
    private readonly redisService: RedisService,
  ) {
    storage.registerSource({ sessions: this });
  }

  async getSession(id: string): Promise<SessionRecord | undefined> {
    const value = await this.redisService.client.get(`session:${id}`);
    if (!value) return;
    const session = JSON.parse(value) as SessionRecord;
    return {
      ...session,
      createdAt: new Date(session.createdAt),
      expiresAt: new Date(session.expiresAt),
      lastActiveAt: new Date(session.lastActiveAt),
    };
  }

  async createSession(record: SessionRecord): Promise<void> {
    const sessionKey = `session:${record.id}`;
    await this.redisService.client.set(sessionKey, JSON.stringify(record), {
      expiration: {
        type: 'PXAT',
        value: record.expiresAt.getTime(),
      },
    });
  }

  async touchSession(id: string, lastActiveAt: Date): Promise<void> {
    const value = await this.redisService.client.get(`session:${id}`);
    if (!value) return;
    const session = JSON.parse(value) as SessionRecord;
    await this.redisService.client.set(
      `session:${id}`,
      JSON.stringify({ ...session, lastActiveAt }),
      { XX: true, KEEPTTL: true },
    );
  }

  async deleteSession(id: string): Promise<boolean> {
    const deleted = await this.redisService.client.del(`session:${id}`);
    return deleted > 0;
  }

  async listUserSessions(userId: string): Promise<SessionRecord[]> {
    const keys = await this.redisService.client.keys('session:*');
    const list: SessionRecord[] = [];

    for (const key of keys) {
      const session = await this.redisService.client.get(key);
      if (!session) continue;
      const parsed = JSON.parse(session) as SessionRecord;
      if (parsed.userId === userId) {
        list.push({
          ...parsed,
          createdAt: new Date(parsed.createdAt),
          expiresAt: new Date(parsed.expiresAt),
          lastActiveAt: new Date(parsed.lastActiveAt),
        });
      }
    }

    return list;
  }

  async deleteUserSessions(userId: string): Promise<void> {
    const keys = await this.redisService.client.keys('session:*');

    for (const key of keys) {
      const session = await this.redisService.client.get(key);
      if (!session) continue;
      const parsed = JSON.parse(session) as SessionRecord;
      if (parsed.userId === userId) {
        await this.redisService.client.del(key);
      }
    }
  }
}
