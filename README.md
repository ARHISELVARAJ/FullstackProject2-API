# Student API

This is a Node.js Express backend project that provides a RESTful API for managing student records.

## Features
- Get all students
- Get a single student by ID
- Create a new student
- Update an existing student
- Delete a student

## API Documentation

### Get All Students
- **URL**: `/students`
- **Method**: `GET`
- **Response**: Array of student objects

### Get Student by ID
- **URL**: `/students/:id`
- **Method**: `GET`
- **Response**: Student object or 404 error

### Create a Student
- **URL**: `/students`
- **Method**: `POST`
- **Body**: JSON object with `name` and `department`
- **Response**: 201 Created with student object

### Update a Student
- **URL**: `/students/:id`
- **Method**: `PUT`
- **Body**: JSON object with optional `name` and `department` fields
- **Response**: 200 OK with updated student object

### Delete a Student
- **URL**: `/students/:id`
- **Method**: `DELETE`
- **Response**: 200 OK message

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```
   Or for development (with nodemon):
   ```bash
   npm run dev
   ```

## Testing

This project uses Jest and Supertest for testing.
To run the tests, execute:
```bash
npm test
```
