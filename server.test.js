const request = require('supertest');
const app = require('./server');

describe('Student API', () => {
    it('should return all students', async () => {
        const res = await request(app).get('/students');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThanOrEqual(2);
    });

    it('should return a single student by id', async () => {
        const res = await request(app).get('/students/1');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('name', 'Arhi');
    });

    it('should create a new student', async () => {
        const res = await request(app)
            .post('/students')
            .send({
                name: 'Alice',
                department: 'ECE'
            });
        expect(res.statusCode).toEqual(201);
        expect(res.body.student).toHaveProperty('name', 'Alice');
    });

    it('should update a student', async () => {
        const res = await request(app)
            .put('/students/2')
            .send({
                department: 'CS'
            });
        expect(res.statusCode).toEqual(200);
        expect(res.body.student).toHaveProperty('department', 'CS');
    });

    it('should delete a student', async () => {
        const res = await request(app).delete('/students/1');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('message', 'Student deleted successfully');
    });
});
