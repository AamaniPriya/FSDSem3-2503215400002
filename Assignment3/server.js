const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware 1: Logger
app.use((req, res, next) => {
    console.log("Method:", req.method);
    console.log("URL:", req.url);
    next();
});

// Middleware 2: Time
app.use((req, res, next) => {
    console.log("Request Time:", new Date());
    next();
});

// Middleware 3: Authentication
function checkAuth(req, res, next) {
    const authorized = true;

    if (authorized) {
        console.log("User authorized");
        next();
    } else {
        res.status(401).send("Unauthorized Access");
    }
}

// Home route
app.get('/', (req, res,next) => {
    fs.readFile(path.join(__dirname, 'home.html'), 'utf8', (err, data) => {
        if (err) {
            return next(err);
        }
        res.send(data);
    });
});

// About route
app.get('/about', checkAuth, (req, res, next) => {
    fs.readFile(path.join(__dirname, 'about.html'), 'utf8', (err, data) => {
        if (err) {
            return next(err);
        }
        res.send(data);
    });
});

// Contact route
app.get('/contact', (req, res, next) => {
    fs.readFile(path.join(__dirname, 'contact.html'), 'utf8', (err, data) => {
        if (err) {
            return next(err);
        }
        res.send(data);
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(500).send("Something went wrong!");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});