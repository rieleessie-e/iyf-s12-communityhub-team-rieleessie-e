
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    if (req.url === '/') {
        res.end('Hello! Welcome to KaziConnect.');
    } else if (req.url === '/about') {
        res.end('KaziConnect connects job seekers with opportunities.');
    } else {
        res.writeHead(404);
        res.end('Page not found');
    }
});

server.listen(4000, () => {
    console.log('Hello server running at http://localhost:4000');
});
