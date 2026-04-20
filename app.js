const express = require('express');
const app = express();
const tasks = require('./routes/tasks');

app.use(express.json());
app.use('/tasks', tasks);

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP' });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;