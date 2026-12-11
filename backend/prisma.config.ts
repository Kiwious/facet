import { config } from 'dotenv';
config({ path: '../.env' });
import {
  defineConfig as ormConfig,
  postgres18,
  postgresDriver,
} from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: './src/core/prisma/contract.prisma',
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});
