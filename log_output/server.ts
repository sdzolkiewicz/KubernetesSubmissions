const randomString: string = crypto.randomUUID();

const printLine = (): void => {
  console.log(`${new Date().toISOString()}: ${randomString}`);
};

printLine();
setInterval(printLine, 5000);
