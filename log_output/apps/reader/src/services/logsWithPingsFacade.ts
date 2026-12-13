import { getLog } from './logs.ts';
import { getPings } from './pings.ts';

export const getLogsWithPings = async (): Promise<string> => {
  const pingsCount = await getPings();
  const log = await getLog();
  const content = `${log} \nPing / Pongs: ${pingsCount}`;

  console.log(content);
  return content;
};
