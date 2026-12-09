const randomString: string = crypto.randomUUID();

export const generateStatus = (): string =>
  `${new Date().toISOString()}: ${randomString}`;

export const logStatus = (): void => {
  console.log(generateStatus());
};
