# student-performance-system

## Project Description
The student Management System is a full stack web application that allows users to manage academic records. Users can add,edit,delete,search and filter student records. The system has automatic features such as calculating letter grade, perfomance analysis/meaning, and pass/fail status pulled from student marks. It also generates class statistics and allows student data to be exported as a CSV Excel report.
---
## Technologies used
### Frontend
- HTML
- CSS
- Javascript
### Backend
- Node.js
- Express.js
### Database
- MongoDB
- Mongoose
### Other tools
- Nodemon
- Visual Studio Code

---
## features
- add new student records
- update existing student records
- delete student records with confirmation
- search students by name
- filter students by major
- dynamic course selection based on selected major
- automatic grade calculation
- automatic pass/faiil status
- grade color indicator
- dashboard statistics
    - total students
    - total marks
    - average marks
    - highest perfoming student
    - lowest performing student
    - Pass count
    - Fail count
    - grade distribution
- student data exported to excel CSV
- responsive user interface

---
## installation

### 1. Clone the project

```bash
git clone <repository-url>
```

or download the ZIP file.

### 2. open the project

Open the project folder in Visual Studio Code.

---

## install the backend components

Navigate to the backend folder.

```bash
cd backend
```

Install dependencies.

```bash
npm install
```

---

## MongoDB Setup

install MongoDB Community Edition.

create a `.env` file inside the backend folder.

example:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/studentPerformanceDB
```

---

## begin the run of the frontend

```bash
npm run dev
```

You should see:

```
MongoDB Connected
Server running on port 5000
```

---

## start the frontend

open the frontend folder.

run using Live Server in Visual Studio Code, by right clicking on index.html.

or open:

```
index.html
```

in your browser.

---

## how to use the system

1. Enter the student's name.
2. Select a major.
3. Select a course.
4. Enter marks.
5. Click **Add Student**.
6. View records in the table.
7. Edit or delete students.
8. Search students by name.
9. Filter students by major.
10. Export records to CSV.

---

## project structure

```
student-performance-system/

│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── css/
│   ├── js/
│   └── index.html
│
└── README.md
```

---

## the database

MongoDB stores student records including:

- Name
- Major
- Course
- Marks
- Grade
- Performance Meaning
- Pass/Fail Status
- Created Date
- Updated Date

---

## limitations

- csv export is supported, but there are no pdf export or implemented
- no user login or authentication
---

## ai/website assisted work

This project was developed by the students with assistance of websites, primarily geeksforgeeks(https://www.geeksforgeeks.org/websites-apps/fullstack-web-development/) and w3schools (https://www.w3schools.com/whatis/whatis_fullstack.asp). They provided clarity, knowledge, testing and explanation for problems that users have come into contact with! There were also youtube videos used to learn and implement new css, to add new styling and responsiveness! 

---

## authors

Eudora Desir
Tobi Savage

COMP4650 – Summer 2026

Wentworth Institute of Technology
