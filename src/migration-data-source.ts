import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

export const MigrationDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL_UNPOOLED,
  entities: ['src/**/*.entity.ts'],
  migrations: ['src/migrations/*.ts'],
});
