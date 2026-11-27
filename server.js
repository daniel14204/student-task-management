
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Temporary task storage
let tasks = [];
let nextId = 1;

// GET: View all tasks
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// POST: Add a new task
app.post('/api/tasks', (req, res) => {
    const { title, description, dueDate } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: 'Task title is required'
        });
    }

    const newTask = {
        id: nextId++,
        title: title.trim(),
        description: description || '',
        dueDate: dueDate || '',
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// PUT: Update an existing task
app.put('/api/tasks/:id', (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    const { title, description, dueDate, completed } = req.body;

    if (title !== undefined) {
        if (!title.trim()) {
            return res.status(400).json({
                message: 'Task title cannot be empty'
            });
        }

        task.title = title.trim();
    }

    if (description !== undefined) {
        task.description = description;
    }

    if (dueDate !== undefined) {
        task.dueDate = dueDate;
    }

    if (completed !== undefined) {
        task.completed = completed;
    }

    res.json(task);
});

// DELETE: Remove a task
app.delete('/api/tasks/:id', (req, res) => {
    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    tasks.splice(taskIndex, 1);

    res.json({
        message: 'Task deleted successfully'
    });
});

// Start server
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
}

module.exports = app;
