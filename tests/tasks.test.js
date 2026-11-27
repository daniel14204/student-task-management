
const { test } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');

const app = require('../server');

test('POST /api/tasks - should create a new task', async () => {
    const response = await request(app)
        .post('/api/tasks')
        .send({
            title: 'Complete assignment',
            description: 'Finish cloud computing report',
            dueDate: '2026-12-01'
        });

    assert.strictEqual(response.status, 201);
    assert.strictEqual(response.body.title, 'Complete assignment');
    assert.strictEqual(response.body.completed, false);
});

test('GET /api/tasks - should return the task list', async () => {
    const response = await request(app)
        .get('/api/tasks');

    assert.strictEqual(response.status, 200);
    assert.ok(Array.isArray(response.body));
});

test('PUT /api/tasks/:id - should update a task', async () => {
    const created = await request(app)
        .post('/api/tasks')
        .send({ title: 'Original task' });

    const id = created.body.id;

    const response = await request(app)
        .put(`/api/tasks/${id}`)
        .send({ title: 'Updated task' });

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.title, 'Updated task');
});

test('DELETE /api/tasks/:id - should delete a task', async () => {
    const created = await request(app)
        .post('/api/tasks')
        .send({ title: 'Task to delete' });

    const id = created.body.id;

    const response = await request(app)
        .delete(`/api/tasks/${id}`);

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.message, 'Task deleted successfully');
});
