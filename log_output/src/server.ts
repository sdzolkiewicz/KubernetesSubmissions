import app from "./app.ts";
import config from "./config/config.ts";
import { logStatus } from "./services/status.ts";

async function start() {
  try {
    app.listen(config.port, () => {
      console.log(`Server running on port ${config.port}`);
      
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

start();

logStatus();
setInterval(logStatus, 5000);