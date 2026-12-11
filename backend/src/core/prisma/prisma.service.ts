import { Injectable, OnModuleDestroy } from '@nestjs/common';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

const contract = contractFromJson<Contract>(contractJson);

@Injectable()
export class PrismaService implements OnModuleDestroy {
  // Prisma 8 has no PrismaClient class to extend, so the client is held here.
  readonly client = postgres({ contract, url: process.env.DATABASE_URL! });

  get orm() {
    return this.client.orm;
  }

  onModuleDestroy() {
    return this.client.close();
  }
}
