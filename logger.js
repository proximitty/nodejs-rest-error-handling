const winston = require('winston');
const path = require('path');
const fs = require('fs');

const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
}

const getLogFileName = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}.log`;
};

const logger = winston.createLogger({
    level: 'error',
    format: winston.format.combine(
        winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),
        winston.format.errors({ stack: true }),
        winston.format.printf(info => {
            return `[${info.timestamp}] ${info.level.toUpperCase()}: ${info.message}`;
        })
    ),
    transports: [
        new winston.transports.File({ 
            filename: path.join(logsDir, getLogFileName()),
            options: { flags: 'a' }
        }),
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.printf(info => {
                    return `[${info.timestamp}] ${info.level}: ${info.message}`;
                })
            )
        })
    ]
});

const logDatabaseError = (query, values, callStack, error) => {
    const errorLog = `
=== DATABASE ERROR ===
Query: ${query}
Values: ${JSON.stringify(values)}
Call Stack Trace: ${callStack}
Error: ${error.message}
Full Error Stack:
${error.stack}
=====================`;
    
    logger.error(errorLog);
};

module.exports = { logger, logDatabaseError };
