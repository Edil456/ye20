const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

const todos = [
    {
        id: 1,
        title: 'Node.js API құру',
        done: false
    }
];

const createGreeting = (name) => ({
    message: name ? `Сәлем, ${name}!` : 'әлем'
});

app.get('/', (req, res) => {
    res.status(200).send('Сервер успешно работает!');
});

app.get('/api/todos', (req, res) => {
    res.status(200).json(todos);
});

app.get('/api/hello', (req, res) => {
    res.status(200).json(createGreeting(req.query.name));
});

app.get('/api/status', (req, res) => {
    res.status(200).json({
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.get('/api/hello/:name', (req, res) => {
    res.status(200).json(createGreeting(req.params.name));
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
