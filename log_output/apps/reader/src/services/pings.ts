import fs from 'node:fs';
import path from 'node:path';

const directory =
  process.env.PINGS_DIR || path.join('/', 'usr', 'src', 'app', 'pings');
const filePath = path.join(directory, 'pings');

export const getPings = async (): Promise<string> => {
  try {
    const data = await fs.readFileSync(filePath, 'utf8');
    return data;
  } catch (err) {
    return `0`;
  }
};
