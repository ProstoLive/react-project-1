from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime, timedelta
import hashlib
import secrets
import copy

app = FastAPI(title="TaskTracker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://localhost:4173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

users_db: dict[int, dict] = {
    1: {
        "id": 1,
        "username": "demo",
        "email": "demo@example.com",
        "full_name": "Demo User",
        "password_hash": hashlib.sha256("demo123".encode()).hexdigest(),
        "created_at": "2026-04-04T12:00:00",
    }
}
tokens_db: dict[str, int] = {}
projects_db: dict[int, dict] = {
    1: {"id": 1, "name": "Мой первый проект", "description": "Демо проект", "color": "#1976d2", "user_id": 1, "created_at": "2024-01-01T10:00:00"},
}
tasks_db: dict[int, dict] = {
    1: {"id": 1, "title": "Изучить React", "description": "Пройти курс по React и TypeScript", "status": "in_progress", "priority": "high", "project_id": 1, "user_id": 1, "created_at": "2024-01-02T09:00:00", "updated_at": "2024-01-02T09:00:00"},
    2: {"id": 2, "title": "Написать тесты", "description": "Покрыть unit тестами основные компоненты", "status": "todo", "priority": "medium", "project_id": 1, "user_id": 1, "created_at": "2024-01-03T11:00:00", "updated_at": "2024-01-03T11:00:00"},
    3: {"id": 3, "title": "Настроить CI/CD", "description": "Настроить GitHub Actions", "status": "done", "priority": "low", "project_id": None, "user_id": 1, "created_at": "2024-01-04T14:00:00", "updated_at": "2024-01-04T15:00:00"},
}

user_counter = 2
project_counter = 2
task_counter = 4


def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()


def get_current_user_id(token: str = Depends(oauth2_scheme)) -> int:
    user_id = tokens_db.get(token)
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Недействительный токен")
    return user_id


def get_user_or_404(user_id: int) -> dict:
    if user_id not in users_db:
        raise HTTPException(status_code=404, detail="Пользователь не найден")
    return users_db[user_id]


class RegisterPayload(BaseModel):
    username: str
    email: str
    full_name: str
    password: str


class UpdateUserPayload(BaseModel):
    full_name: Optional[str] = None
    email: Optional[str] = None


class TaskPayload(BaseModel):
    title: str
    description: str = ""
    status: str = "todo"
    priority: str = "medium"
    project_id: Optional[int] = None


class TaskPatchPayload(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    project_id: Optional[int] = None


class ProjectPayload(BaseModel):
    name: str
    description: str = ""
    color: str = "#1976d2"


class ProjectUpdatePayload(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    color: Optional[str] = None


def user_response(user: dict) -> dict:
    return {k: v for k, v in user.items() if k != "password_hash"}



@app.post("/auth/login")
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    user = next((u for u in users_db.values() if u["username"] == form_data.username), None)
    if not user or user["password_hash"] != hash_password(form_data.password):
        raise HTTPException(status_code=400, detail="Неверный логин или пароль")
    token = secrets.token_hex(32)
    tokens_db[token] = user["id"]
    return {"access_token": token, "token_type": "bearer", "user": user_response(user)}


@app.post("/auth/register", status_code=201)
def register(payload: RegisterPayload):
    global user_counter
    if any(u["username"] == payload.username for u in users_db.values()):
        raise HTTPException(status_code=400, detail="Логин уже занят")
    if any(u["email"] == payload.email for u in users_db.values()):
        raise HTTPException(status_code=400, detail="Email уже используется")
    new_user = {
        "id": user_counter,
        "username": payload.username,
        "email": payload.email,
        "full_name": payload.full_name,
        "password_hash": hash_password(payload.password),
        "created_at": datetime.now().isoformat(),
    }
    users_db[user_counter] = new_user
    user_counter += 1
    token = secrets.token_hex(32)
    tokens_db[token] = new_user["id"]
    return {"access_token": token, "token_type": "bearer", "user": user_response(new_user)}


@app.get("/users/me")
def get_me(user_id: int = Depends(get_current_user_id)):
    return user_response(get_user_or_404(user_id))


@app.put("/users/me")
def update_me(payload: UpdateUserPayload, user_id: int = Depends(get_current_user_id)):
    user = get_user_or_404(user_id)
    if payload.full_name is not None:
        user["full_name"] = payload.full_name
    if payload.email is not None:
        user["email"] = payload.email
    return user_response(user)


@app.get("/tasks")
def get_tasks(user_id: int = Depends(get_current_user_id)):
    return [t for t in tasks_db.values() if t["user_id"] == user_id]


@app.get("/tasks/{task_id}")
def get_task(task_id: int, user_id: int = Depends(get_current_user_id)):
    task = tasks_db.get(task_id)
    if not task or task["user_id"] != user_id:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    return task


@app.post("/tasks", status_code=201)
def create_task(payload: TaskPayload, user_id: int = Depends(get_current_user_id)):
    global task_counter
    now = datetime.now().isoformat()
    task = {
        "id": task_counter,
        "title": payload.title,
        "description": payload.description,
        "status": payload.status,
        "priority": payload.priority,
        "project_id": payload.project_id,
        "user_id": user_id,
        "created_at": now,
        "updated_at": now,
    }
    tasks_db[task_counter] = task
    task_counter += 1
    return task


@app.put("/tasks/{task_id}")
def update_task(task_id: int, payload: TaskPayload, user_id: int = Depends(get_current_user_id)):
    task = tasks_db.get(task_id)
    if not task or task["user_id"] != user_id:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    task.update({
        "title": payload.title,
        "description": payload.description,
        "status": payload.status,
        "priority": payload.priority,
        "project_id": payload.project_id,
        "updated_at": datetime.now().isoformat(),
    })
    return task


@app.patch("/tasks/{task_id}")
def patch_task(task_id: int, payload: TaskPatchPayload, user_id: int = Depends(get_current_user_id)):
    task = tasks_db.get(task_id)
    if not task or task["user_id"] != user_id:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    update_data = payload.model_dump(exclude_none=True)
    task.update(update_data)
    task["updated_at"] = datetime.now().isoformat()
    return task


@app.delete("/tasks/{task_id}", status_code=204)
def delete_task(task_id: int, user_id: int = Depends(get_current_user_id)):
    task = tasks_db.get(task_id)
    if not task or task["user_id"] != user_id:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    del tasks_db[task_id]


@app.get("/projects")
def get_projects(user_id: int = Depends(get_current_user_id)):
    return [p for p in projects_db.values() if p["user_id"] == user_id]


@app.post("/projects", status_code=201)
def create_project(payload: ProjectPayload, user_id: int = Depends(get_current_user_id)):
    global project_counter
    project = {
        "id": project_counter,
        "name": payload.name,
        "description": payload.description,
        "color": payload.color,
        "user_id": user_id,
        "created_at": datetime.now().isoformat(),
    }
    projects_db[project_counter] = project
    project_counter += 1
    return project


@app.put("/projects/{project_id}")
def update_project(project_id: int, payload: ProjectPayload, user_id: int = Depends(get_current_user_id)):
    project = projects_db.get(project_id)
    if not project or project["user_id"] != user_id:
        raise HTTPException(status_code=404, detail="Проект не найден")
    project.update({"name": payload.name, "description": payload.description, "color": payload.color})
    return project


@app.delete("/projects/{project_id}", status_code=204)
def delete_project(project_id: int, user_id: int = Depends(get_current_user_id)):
    project = projects_db.get(project_id)
    if not project or project["user_id"] != user_id:
        raise HTTPException(status_code=404, detail="Проект не найден")
    del projects_db[project_id]
