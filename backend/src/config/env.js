console.log('🔥 ENV.JS EXECUTED');


import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Recreate __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from project root
dotenv.config({
  path: join(__dirname, '..', '..', '.env')
});

// Fail fast if required env vars are missing
if (!process.env.DATABASE_URL) {
  throw new Error('❌ DATABASE_URL is missing in environment variables');
}

if (!process.env.PORT) {
  throw new Error('❌ PORT is missing in environment variables');
}

// Optional: export env (nice for testing / clarity)
export default {
  PORT: process.env.PORT,
  DATABASE_URL: process.env.DATABASE_URL
};
