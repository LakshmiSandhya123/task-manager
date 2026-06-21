# Task Manager (Flask + SQLite)

## Overview

Task Manager is a full-stack web application that allows users to manage tasks efficiently. Users can add, update, delete, and track their tasks through a simple interface.

The project integrates a frontend built with HTML, CSS, and JavaScript with a Python backend using Flask and a SQLite database.


## Features

* Add new tasks
* Edit existing tasks
* Delete tasks
* Mark tasks as completed or incomplete
* Filter tasks (All / Active / Completed)
* Task counter
* Dark and light mode
* Persistent storage using SQLite


## Tech Stack

Frontend:

* HTML
* CSS
* JavaScript

Backend:

* Python
* Flask

Database:

* SQLite

## Project Structure

Task_Manager/
│
├── backend/
│     └── app.py
│
├── frontend/
│     ├── templates/
│     │     └── index.html
│     │
│     └── static/
│           ├── style.css
│           └── script.js


## How to Run

Step 1: Install Flask

```
python -m pip install flask
```

Step 2: Navigate to backend

```
cd Task_Manager
cd backend
```

Step 3: Run application

```
python app.py
```

Step 4: Open in browser

```
http://127.0.0.1:5000
```

## API Endpoints

Refer to the API Endpoints section.


## Database Schema

Refer to the Database Schema section.


## Future Enhancements

* User authentication
* Task deadlines and priority
* Search and sorting
* Dashboard with analytics
* Deployment


## Learning Outcomes

* Built REST APIs using Flask
* Integrated frontend with backend
* Implemented CRUD operations
* Used SQLite for persistent storage
* Developed a full-stack application


## Conclusion

This project demonstrates a complete full-stack workflow and can be extended further with advanced features like authentication and deployment.
