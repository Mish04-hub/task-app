const express = require('express');
const router = express.Router();

let tasks = [];

router.post('/', (req, res) => {
    const task = { id: Date.now(), name: req.body.name };
    tasks.push(task);
    res.status(201).json(task);
});

router.get('/', (req, res) => {
    res.json(tasks);
});

router.put('/:id', (req, res) => {
    tasks = tasks.map(t =>
        t.id == req.params.id ? { ...t, name: req.body.name } : t
    );
    res.json({ message: "Updated" });
});

router.delete('/:id', (req, res) => {
    tasks = tasks.filter(t => t.id != req.params.id);
    res.json({ message: "Deleted" });
});

module.exports = router;