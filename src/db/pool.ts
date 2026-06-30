import { Pool } from 'pg';

export const pool = new Pool({
  user: 'postgres',
  password: 'postgress',
  host: 'localhost',
  port: 5432,
  database: 'ecom',
});
