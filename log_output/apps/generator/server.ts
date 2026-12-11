import fs from 'node:fs';
import path from 'node:path';

const randomString: string = crypto.randomUUID();

const directory =
  process.env.LOG_DIR || path.join('/', 'usr', 'src', 'app', 'logs');

const filePath = path.join(directory, 'logs');

export const generateStatus = (): string =>
  `${new Date().toISOString()}: ${randomString}`;

export const commitToFile = (content: string): void => {
  fs.writeFile(filePath, content + `\n`, { flag: 'a+' }, (err) => {
    {
      if (err) {
        console.error(err);
      } else {
        console.log('Wrote to file: ' + content);
      }
    }
  });
};

fs.mkdirSync(directory, { recursive: true });

setInterval(() => commitToFile(generateStatus()), 5000);
