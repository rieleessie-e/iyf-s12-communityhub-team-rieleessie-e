
const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, '../../requests.log');

const logger = (req, res, next) => {
    const start = Date.now();
    const timestamp = new Date().toISOString();

    req.requestTime = timestamp;

    res.on('finish', () => {
        const duration = Date.now() - start;

        const message = `${timestamp} ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms\n`;

        console.log(message.trim());

        fs.appendFile(logFile, message, (error) => {
            if (error) {
                console.error('Unable to write log:', error.message);
            }
        });
    });

    next();
};

module.exports = logger;
