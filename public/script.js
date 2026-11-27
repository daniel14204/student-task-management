
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');

// Get all tasks from the server
async function loadTasks() {
    try {
        const response = await fetch('/api/tasks');
        const tasks = await response.json();

        displayTasks(tasks);
    } catch (error) {
        console.error('Error loading tasks:', error);
        taskList.textContent = 'Unable to load tasks.';
    }
}

// Display tasks on the webpage

function displayTasks(tasks) {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.textContent = 'No tasks yet. Add your first task!';
        return;
    }

    tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-item';

        const title = document.createElement('h3');
        title.textContent = task.title;

        const description = document.createElement('p');
        description.textContent = task.description || 'No description';

        const dueDate = document.createElement('p');
        dueDate.textContent = task.dueDate
            ? `Due Date: ${task.dueDate}`
            : 'No due date';

        // Edit button
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.addEventListener('click', () => editTask(task));

        // Delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-button';
        deleteButton.addEventListener('click', () => deleteTask(task.id));

        taskDiv.append(
            title,
            description,
            dueDate,
            editButton,
            deleteButton
        );

        taskList.appendChild(taskDiv);
    });
}


// Add a new task
taskForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const dueDate = document.getElementById('taskDueDate').value;

    try {
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title,
                description,
                dueDate
            })
        });

        if (!response.ok) {
            const error = await response.json();
            alert(error.message);
            return;
        }

        taskForm.reset();
        loadTasks();
    } catch (error) {
        console.error('Error adding task:', error);
        alert('Unable to add task.');
    }
});

// Load tasks when the page opens
loadTasks();


async function editTask(task) {
    const title = prompt('Enter the updated task title:', task.title);

    // Cancel editing if the user presses Cancel
    if (title === null) {
        return;
    }

    if (!title.trim()) {
        alert('Task title cannot be empty.');
        return;
    }

    const description = prompt(
        'Enter the updated description:',
        task.description
    );

    if (description === null) {
        return;
    }

    const dueDate = prompt(
        'Enter the updated due date (YYYY-MM-DD):',
        task.dueDate
    );

    if (dueDate === null) {
        return;
    }

    try {
        const response = await fetch(`/api/tasks/${task.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title,
                description,
                dueDate
            })
        });

        if (!response.ok) {
            const error = await response.json();
            alert(error.message);
            return;
        }

        loadTasks();
    } catch (error) {
        console.error('Error updating task:', error);
        alert('Unable to update task.');
    }
}

async function deleteTask(id) {
    const confirmed = confirm('Are you sure you want to delete this task?');

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            alert('Unable to delete task.');
            return;
        }

        loadTasks();
    } catch (error) {
        console.error('Error deleting task:', error);
        alert('Unable to delete task.');
    }
}
