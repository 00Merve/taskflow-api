const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "../../log");
const logFilePath = path.join(logDir, "requests.log");

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const logLine = `[${timestamp}] ${req.method} ${req.originalUrl}\n`;

  console.log(logLine.trim());

  fs.appendFile(logFilePath, logLine, (err) => {
    if (err) {
      console.error("Log kaydı yazılamadı:", err.message);
    }
  });

  next();
};

module.exports = logger;