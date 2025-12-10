import * as fs from 'fs';
import * as path from 'path';

const logDir = path.join(__dirname, '../../logs');
console.log(logDir);
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const logFile = path.join(logDir, 'app.log');
export function writeLog(message: string) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}\n`;
  fs.appendFileSync(logFile, logMessage, { encoding: 'utf8' });
}
