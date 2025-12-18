const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Hamara temporary database
let tasks = [
    { id: 1, title: "Learn React Components", status: "Completed" },
    { id: 2, title: "Create Task Manager UI", status: "Pending" },
    { id: 3, title: "Submit Internship Assignment", status: "In Progress" }
];

// 1. GET Request (List bhejo)
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// 2. POST Request (Naya task add karo)
app.post('/api/tasks', (req, res) => {
    const newTask = req.body;
    tasks.push(newTask);
    res.json({ message: "Task added!", task: newTask });
});

// --- AAJ KA TASK (DAY 4) ---

// 3. DELETE Request (Task mitane ke liye)
app.delete('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    // Jo ID match karegi, usko chhod kar baaki sab rakh lenge (Filter)
    tasks = tasks.filter(task => task.id !== id);
    res.json({ message: "Task deleted successfully!" });
});

// 4. PUT Request (Task sudharne/Edit karne ke liye)
app.put('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updatedTitle = req.body.title;

    // List me wo task dhundo aur update karo
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, title: updatedTitle };
        }
        return task;
    });

    res.json({ message: "Task updated successfully!" });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});