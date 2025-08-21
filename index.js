const express = require('express');
const redis = require('redis');
const process = require('process');

const app = express();
const client = redis.createClient({
    host: 'redis-server',
    port: 6379
});

// Handle Redis connection events
client.on('connect', () => {
    console.log('Connected to Redis');
    client.set('visits', 0);
});

client.on('error', (err) => {
    console.error('Redis connection error:', err);
});

client.on('ready', () => {
    console.log('Redis client ready');
});

app.get('/', (req, res) => {
    process.exit(0);
    client.get('visits', (err, visits) => {
        if (err) {
            console.error('Error getting visits:', err);
            return res.status(500).send('Error getting visits');
        }
        res.send('Number of visits is ' + visits);
        client.set('visits', parseInt(visits) + 1);
    });
});

// Only start the server after Redis is connected
client.on('connect', () => {
    app.listen(8081, () => {
        console.log('Listening on port 8081');
    });
});