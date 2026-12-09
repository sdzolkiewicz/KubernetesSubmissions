let counter: number = 0;

export const getRequestCount = (): number => {
  return counter;
};

export const increaseRequestCount = (): void => {
  counter++;
};

export const reqisterRequest = (): number => {
  const count = getRequestCount();
  increaseRequestCount();
  return count;
};

export default { reqisterRequest };
