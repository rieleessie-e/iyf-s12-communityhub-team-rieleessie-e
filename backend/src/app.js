
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const routes = require('./routes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logger);

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to KaziConnect API',
        status: 'Running'
    });
});

app.get('/about', (req, res) => {
    res.json({
        name: 'KaziConnect',
        description: 'A community platform connecting job seekers with employers and opportunities.'
    });
});

app.get('/api/time', (req, res) => {
    res.json({
        requestTime: req.requestTime || new Date().toISOString()
    });
});

app.use('/api', routes);

app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

app.use(errorHandler);

module.exports = app;
