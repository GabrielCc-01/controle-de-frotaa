import pkg from 'pg';
const { Pool } = pkg;

export const pool = new Pool({
  user: 'seu_usuario',
  host: 'localhost',
  database: 'frota',
  password: '213354@sis',
  port: 5432
});
