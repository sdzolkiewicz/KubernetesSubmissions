import { error } from 'node:console';
import fs from 'node:fs';
import path from 'node:path';

const directory =
  process.env.LOG_DIR || path.join('/', 'usr', 'src', 'app', 'logs');
const filePath = path.join(directory, 'logs');

export const getStatus = async (): Promise<string> => {
  try {
    const data = await fs.readFileSync(filePath, 'utf8');
    return data;
  } catch (err) {
    throw err;
  }
};
