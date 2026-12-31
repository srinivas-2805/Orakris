# Project Management — Frontend Endpoint API (in-depth)

Base URL: `/api/project`

> Auth: Backend uses Spring Security + JWT. Add `Authorization: Bearer <jwt>`.

---

## Common payload rules

### 1) Dates (`LocalDate`)
Send `YYYY-MM-DD` strings.

### 2) Task status enum (`Task.TaskStatus`)
Use one of:
- `CREATED`
- `NOT_STARTED`
- `IN_PROGRESS`
- `COMPLETED`
- `OVERDUE`

---

## Projects

### 1) Create project (add id to edit)
- **Method:** `POST`
- **Path:** `/create`
- **Access:** `ADMIN, SUPERADMIN` (controller has `@PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")`)
```json
- **Payload:** { "id":"4",
  "projectCode": "ERP003",
  "projectName": "Orakris ERP System",
  "description": "ERP platform for employee, project, payroll and task management",
  "clientName": "Orakris Technologies",
  "projectManagerId": "EMP1001",
  "startDate": "2026-05-18",
  "endDate": "2026-12-31",
  "status": "PLANNING",
  "budget": 500000.00,
  "createdBy": "admin",
  "updatedBy": "admin"
}
```
- **Returns:** `Project`

### 2) Get projects (role-aware)
- **Method:** `GET`
- **Path:** `/getAllProjects`
- **Access:** `USER, ADMIN, SUPERADMIN`
- **Payload:** none
- **Behavior:**
  - If caller has `ROLE_ADMIN` or `ROLE_SUPERADMIN` => returns all projects.
  - Otherwise => returns only projects assigned to the logged-in user (by JWT principal username).
- **Returns:** `List<Project>`





### 3) Assign user to project
- **Method:** `POST`
- **Path:** `/assign`
- **Access:** `ADMIN, SUPERADMIN`
- **Payload:** `ProjectAssignDto`
```json
{
  "username": "string",
  "projectId": 123
}
```
- **Returns:** `ProjectEmployee`

---

## Tasks

### 4) Create / Edit task (upsert-style)
> Backend treats `taskId` inside payload: if provided, it updates existing task; if null, it creates new.

- **Method:** `POST`
- **Path:** `/task/create`
- **Access:** `ADMIN, SUPERADMIN`
- **Payload:** `TaskCreationDto`
```json
{
  "taskId": 1,               // optional (if null -> create)
  "title": "string",       // required
  "description": "string",// optional
  "taskStatus": "CREATED|NOT_STARTED|IN_PROGRESS|COMPLETED|OVERDUE",
  "deadLine": "YYYY-MM-DD", // optional
  "projectId": 10,          // required
  "username": "string"    // backend uses to set the assignee
}
```
  - `title` is required (`@NotBlank`).
  - `projectId` is required (`@NotNull`).
- **Returns:** `Task`
  - If `taskId` was null: HTTP `201 CREATED`.
  - Else: HTTP `200 OK`.

### 5) Get my tasks
- **Method:** `GET`
- **Path:** `/task/getMyTasks`
- **Access:** `USER, ADMIN, SUPERADMIN`
- **Payload:** none
- **Behavior:** returns only top-level tasks (where `parentTaskId IS NULL`) assigned to the logged-in user.
- **Returns:** `List<TaskResponseDto>`

#### `TaskResponseDto` fields (returned)
```json
{
  "taskId": 1,
  "title": "string",
  "description": "string",
  "taskStatus": "CREATED|...",
  "deadLine": "YYYY-MM-DD",
  "projectId": 10,
  "username": "assigneeUsername"
}
```

---

## Subtasks

### 6) Create / Edit subtask (upsert-style)
> Backend treats `taskId` inside payload as: if present => update; else => create. Subtasks are linked via `parentTaskId`.

- **Method:** `POST`
- **Path:** `/task/subtask/create`
- **Access:** `ADMIN, SUPERADMIN`
  - (Controller has `@PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")`)
- **Payload:** `SubTaskDto`
```json
{
  "taskId": 5,                 // optional (if null -> create)
  "parentTaskId": 1,         // required by DTO annotations, but backend uses it to link
  "title": "string",         // required
  "description": "string",  // optional
  "taskStatus": "CREATED|NOT_STARTED|IN_PROGRESS|COMPLETED|OVERDUE",
  "deadLine": "YYYY-MM-DD", // optional
  "projectId": 10,           // required
  "username": "string"      // required by backend logic
}
```
- **Returns:** `SubTaskDto`
  - If `taskId` null => HTTP `201 CREATED`, else `200 OK`.

### 7) Get subtasks of a task
- **Method:** `GET`
- **Path:** `/task/subtask/{taskId}`
- **Access:** `USER, ADMIN, SUPERADMIN`
- **Payload:** path param `taskId`
- **Behavior (authorization):**
  - Backend finds the assignee/owner of the task via `repo.findUsernameByTaskId(taskId)`.
  - If caller is **not admin**: access is allowed only if `username` matches that task owner.
  - If caller is **admin/superadmin**: access allowed.
- **Returns:** `List<SubTaskDto>`

#### `SubTaskDto` fields (returned)
```json
{
  "taskId": 5,
  "parentTaskId": 1,
  "title": "string",
  "description": "string",
  "taskStatus": "CREATED|...",
  "deadLine": "YYYY-MM-DD",
  "projectId": 10,
  "username": "assigneeUsername"
}
```

---

## Comments

### 8) Add / Edit comment (upsert-style)
> Controller forces `username` from JWT principal to prevent spoofing. Like tasks, if `id` is present => edit; if `id` null => create.

- **Method:** `POST`
- **Path:** `/task/comment/newcomment`
- **Access:** `USER, ADMIN, SUPERADMIN`
- **Payload:** `CommentDto`
```json
{
  "id": 99,               // optional (if null -> create)
  "description": "text",
  "username": "will be ignored/overwritten from JWT",
  "taskId": 1            // required
}
```
- **Behavior:**
  - Backend checks authorization for editing:
    - If `id` provided, only original comment owner can edit unless user is admin/superadmin.
- **Returns:** `CommentDto`
  - Controller returns the DTO from `taskService.NewComment(...)`.

### 9) Get comments for a task
- **Method:** `GET`
- **Path:** `/task/comment/getComments?taskId={taskId}`
- **Access:** `USER, ADMIN, SUPERADMIN`
- **Payload:** query param `taskId`
- **Behavior:** returns comments for a task.
- **Returns:** `List<CommentDto>`

#### `CommentDto` fields (returned)
```json
{
  "id": 99,
  "description": "text",
  "username": "commentOwnerUsername",
  "taskId": 1
}
```

---



### 10) Delete task
- **Method:** `DELETE`
- **Path:** `/task/{taskId}`
- **Access:** `ADMIN, SUPERADMIN`
- **Behavior:** throws error if task has subtasks.

### 11) Delete subtask
- **Method:** `DELETE`
- **Path:** `/task/subtask/{taskId}`
- **Access:** `ADMIN, SUPERADMIN`

### 12) Delete comment
- **Method:** `DELETE`
- **Path:** `/task/comment/{commentId}`
- **Access:** `USER, ADMIN, SUPERADMIN`
- **Behavior:** allows delete if admin/superadmin OR comment owner.

---

## Edit option mapping (how to use `id` / `taskId`)

- **Edit task:** call `POST /task/create` with:
  - `taskId` set to existing task id
  - `title`, `description`, `taskStatus`, `deadLine`, `projectId`, `username`

- **Edit subtask:** call `POST /task/subtask/create` with:
  - `taskId` set to existing subtask id
  - include `parentTaskId` to preserve hierarchy

- **Edit comment:** call `POST /task/comment/newcomment` with:
  - `id` set to existing comment id
  - include updated `description` and `taskId`
  - `username` is overwritten from JWT; frontend can still send it but it won’t be trusted.
