const express = require('express'); // Import the Express library

const app = express(); // Create an express application

const PORT = 5000; // Define the part number

// Routing
app.get('/', (req, res) => {
    res.send("Hello from backend");
});

app.get('/add', (req, res) => {
    res.send("Hello from  Add Route");
})    

app.listen(PORT, () => {
    console.log("Server is running on port -", + PORT);
})

