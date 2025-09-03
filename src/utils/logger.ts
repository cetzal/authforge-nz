import pino from "pino";
import moment from "moment-timezone";

const timezoned = () =>
  moment().tz("America/Merida").format("DD-MM-YYYY HH:mm:ss");

const logger = pino({
  transport: {
    target: "pino-pretty",
    options: {
      colorize: true,
      levelFirst: true,
      ignore: "pid,hostname",
    },
  },
  timestamp: () => `,"time":"${timezoned()}"`,
});

export default logger;
