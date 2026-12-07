# User Registration and Login Demo

A small full-stack authentication learning project. It combines a FastAPI
backend and a browser-based signup/login interface to demonstrate account
registration, password hashing, credential verification, and password changes.

## Features

- Signup with a name, email address, and password.
- Client-side confirmation that the password fields match.
- Password hashing and verification with `bcrypt`.
- Login using an email address and password.
- Password changes after verifying the current password.
- FastAPI serves the HTML pages and static assets, so the interface and API
  share the same origin.
- Example product CRUD API endpoints are also included.

## Technology

- Python, FastAPI, and Uvicorn
- SQLAlchemy and MySQL via PyMySQL
- Pydantic for request and response validation
- HTML, CSS, and vanilla JavaScript
- `bcrypt` for password hashing

## Setup

Run these commands from this directory:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Create a MySQL database, then set `DATABASE_URL` to its connection string. For
example, in PowerShell:

```powershell
$env:DATABASE_URL = "mysql+pymysql://username:password@localhost:3306/database_name"
```

Use your own MySQL username, password, and database name. If the password
contains reserved URL characters, URL-encode them in the connection string.
The database must exist before starting the application.

Create the tables described by the SQLAlchemy models:

```powershell
python models.py
```

Then start the web app:

```powershell
uvicorn main:app --reload
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) to sign up, or
[http://127.0.0.1:8000/login.html](http://127.0.0.1:8000/login.html) to log in.
The interactive API documentation is available at
[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

## Authentication API

- `POST /register` — accepts `name`, `email`, and `password`.
- `POST /login` — accepts `email` and `password`.
- `PUT /users/{user_id}/password` — accepts `current_password` and
  `new_password`.

The signup and login forms display API success or error messages. A successful
login currently displays a confirmation; it does not create a persistent
browser session or navigate to a protected page.

## Learning-project note

This is a classroom demo, not production-ready authentication. In particular,
the login endpoint currently returns a placeholder token, and the password
change endpoint accepts a user ID without authenticating the caller. A real
application should use authenticated sessions or properly validated tokens,
authorize password changes for the signed-in user, and handle secrets through
secure configuration.
