import fs from "node:fs";
import path from "node:path";
import config from "../config/config.ts";

const directory = config.pings_dir;

const filePath = path.join(directory, "pings");

fs.mkdirSync(directory, { recursive: true });

export const getRequestCount = async (): Promise<number> => {
  try {
    const data = await fs.readFileSync(filePath, "utf8");
    return Number(data);
  } catch (err) {
    throw err;
  }
};

export const commitToFile = async (content: string): Promise<void> => {
  await fs.writeFile(filePath, content, (err) => {
    {
      if (err) {
        console.error(err);
      } else {
        console.log("Wrote to file: " + content);
      }
    }
  });
};

export const reqisterRequest = async (): Promise<number> => {
  let count = 0;
  try {
    count = await getRequestCount();
  } catch (err) {
    console.log("Initialized pings file");
  } finally {
    await commitToFile(String(count + 1));
  }
  return count;
};

export const getPings = async (): Promise<number> => {
  try {
    return await getRequestCount();
  } catch (err) {
    console.log(err);
    return 0;
  }
};

export default { reqisterRequest, getPings };
