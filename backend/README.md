# Dashboard Backend API

FastAPI backend for the Angular Dashboard Application.

## Tech Stack
- **Framework:** FastAPI
- **Database:** SQLite (file-based, zero installation!)
- **Authentication:** JWT (JSON Web Tokens)
- **ORM:** SQLAlchemy

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Run the Server
```bash
python main.py
```
Or with uvicorn:
```bash
uvicorn main:app --reload --port 3000
```

The database file `dashboard.db` will be created automatically!

The API will be available at: `http://localhost:3000`

## API Documentation
- **Swagger UI:** http://localhost:3000/api/docs
- **ReDoc:** http://localhost:3000/api/redoc

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login and get token |

### Users (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/` | Get all users |
| GET | `/api/users/me` | Get current user |
| GET | `/api/users/{id}` | Get user by ID |
| PUT | `/api/users/{id}` | Update user |
| DELETE | `/api/users/{id}` | Delete user (not self) |

### Chats (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/chats/` | Get all messages |
| POST | `/api/chats/` | Send message |
| DELETE | `/api/chats/` | Clear all messages |

### Uploads (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/uploads/` | Get all uploads |
| GET | `/api/uploads/{id}` | Get upload by ID |
| POST | `/api/uploads/` | Upload file |
| PUT | `/api/uploads/{id}` | Update upload metadata |
| DELETE | `/api/uploads/{id}` | Delete upload |

## Request/Response Examples

### Register
```json
POST /api/auth/register
{
    "fullname": "Anne Hunter",
    "email": "anne.hunter@gmail.com",
    "password": "anne123",
    "confirm_password": "anne123"
}
```

### Login
```json
POST /api/auth/login
{
    "email": "anne.hunter@gmail.com",
    "password": "anne123"
}

Response:
{
    "access_token": "eyJ...",
    "token_type": "bearer",
    "user": {
        "id": 1,
        "fullname": "Anne Hunter",
        "email": "anne.hunter@gmail.com"
    }
}
```

### Send Chat Message
```json
POST /api/chats/
Authorization: Bearer <token>

{
    "message": "Hi everyone!"
}
```

## Project Structure
```
backend/
├── main.py              # FastAPI entry point
├── config.py            # Configuration settings
├── database.py          # Database connection
├── dependencies.py      # Auth dependencies
├── requirements.txt     # Python dependencies
├── .env.example         # Environment template
├── models/              # SQLAlchemy models
│   ├── user.py
│   ├── chat.py
│   └── upload.py
├── schemas/             # Pydantic schemas
│   ├── user.py
│   ├── chat.py
│   └── upload.py
├── routers/             # API routes
│   ├── auth.py
│   ├── users.py
│   ├── chats.py
│   └── uploads.py
└── uploads/             # Uploaded files directory
```
