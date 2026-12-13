import "dotenv/config";
import path from "node:path";

export default {
  port: process.env.PORT || 3000,
  pings_dir:
    process.env.PINGS_DIR || path.join("/", "usr", "src", "app", "pings"),
};
