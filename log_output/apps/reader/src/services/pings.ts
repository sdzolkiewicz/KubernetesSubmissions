export const getPings = async (): Promise<string> => {
  try {
    const response = await fetch('http://pingpong-svc:2345/pings');
    const data = await response.json();
    return data;
  } catch (err) {
    return `0`;
  }
};
