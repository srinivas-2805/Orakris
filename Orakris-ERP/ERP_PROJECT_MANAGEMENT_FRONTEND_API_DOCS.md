# ERP Project Management API Documentation

This document provides a clean, frontend-friendly guide to the API endpoints available for the ERP Project Management module. It is designed to help frontend developers easily integrate the backend without needing to read the source code.

---

## 🔒 Authentication & Authorization
All endpoints require a valid JWT token passed in the `Authorization` header.
- **Header Format:** `Authorization: Bearer <your_jwt_token>`
- **Roles Available:** `SUPERADMIN`, `ADMIN`, `USER` (Employee)

---

## 📦 1. Product APIs

### Get All Products
- **Endpoint:** `GET /api/product/getAllProducts`
- **Purpose:** Retrieves a list of products.
- **Frontend Usage:** Used in the main Product Dashboard list view.
- **Access:** SuperAdmin, Admin, User
- **Request:** No payload.
- **Response:**
```json
[
  {
    "id": 1,
    "productname": "ERP System",
    "budget": 100000,
    "manager_id": {"id": "1"},
    "description": "Internal ERP Management",
    "status": "ACTIVE",
    "deleted": "false",
    "clientName": {"name": "Acme Corp"}
  }
]
```
- **Notes:** Returns products filtered by the logged-in user's role. `manager_id` and `clientName` are stored as JSON nodes.

### Create / Update Product
- **Endpoint:** `POST /api/product/createProduct`
- **Purpose:** Creates a new product or updates an existing one.
- **Frontend Usage:** Used in the "Add Product" or "Edit Product" modal/form.
- **Access:** SuperAdmin, Admin
- **Request Body:**
```json
{
  "id": 1, // Optional. Include only if updating an existing product.
  "productname": "ERP System", // Required
  "budget": 100000,
  "manager_id": {"id": "1"},
  "description": "Internal ERP Management",
  "status": "ACTIVE",
  "deleted": "false",
  "clientName": {"name": "Acme Corp"}
}
```
- **Response:** Returns the created/updated product object (exact match to the Get All response).
- **Notes:** Acts as an upsert. If `id` is provided, it updates; otherwise, it creates.

### Delete Product
- **Endpoint:** `DELETE /api/product/deleteProduct/{id}`
- **Purpose:** Deletes a specific product.
- **Frontend Usage:** Used when clicking the delete icon on a product card/row.
- **Access:** SuperAdmin, Admin
- **Path Params:**
  - `id` (Long): The ID of the product to delete.
- **Response:** `200 OK` (Empty body)
- **Notes:** Only admins can delete products.

### Get Product Users
- **Endpoint:** `GET /api/product/{productId}/users`
- **Purpose:** Retrieves a distinct list of all employees assigned to *any* project under this product.
- **Frontend Usage:** Used to display the team working on a specific product.
- **Access:** SuperAdmin, Admin, User
- **Path Params:**
  - `productId` (Long): The ID of the product.
- **Response:**
```json
[
  {
    "id": 101,
    "username": "jdoe",
    "email": "jdoe@example.com",
    "role": "USER",
    "phoneNumber": "1234567890"
  }
]
```
- **Notes:** Returns clean user details.

---

## 🏗️ 2. Project APIs

### Get All Projects
- **Endpoint:** `GET /api/project/getAllProjects`
- **Purpose:** Retrieves a list of projects based on the user's role.
- **Frontend Usage:** Used in the general Projects Dashboard.
- **Access:** SuperAdmin, Admin, User
- **Response:**
```json
[
  {
    "id": 1,
    "projectCode": "PRJ-001",
    "projectName": "Frontend Revamp",
    "description": "Revamping the UI",
    "clientName": "Acme Corp",
    "projectManagerId": "EMP-001",
    "startDate": "2023-01-01",
    "endDate": "2023-12-31",
    "status": "PLANNING",
    "budget": 50000.00,
    "productId": 1
  }
]
```
- **Notes:** Admins see all projects. Regular users only see projects they are explicitly assigned to. Status defaults to `PLANNING`.

### Get Projects by Product
- **Endpoint:** `GET /api/product/{productId}/projects`
- **Purpose:** Retrieves all projects belonging to a specific product.
- **Frontend Usage:** Used when drilling down into a Product to see its sub-projects.
- **Access:** SuperAdmin, Admin, User
- **Path Params:**
  - `productId` (Long): The product's ID.
- **Response:** List of Project objects (same format as Get All Projects).

### Get Project Details
- **Endpoint:** `GET /api/project/{projectId}`
- **Purpose:** Retrieves detailed information for a single project.
- **Frontend Usage:** Used to populate the specific Project Overview page.
- **Access:** SuperAdmin, Admin, User
- **Path Params:**
  - `projectId` (Long): The project's ID.
- **Response:** Single Project object.

### Create / Update Project
- **Endpoint:** `POST /api/project/create`
- **Purpose:** Creates a new project or updates an existing one.
- **Frontend Usage:** Used in the "Create Project" or "Edit Project" modal.
- **Access:** SuperAdmin, Admin
- **Request Body:**
```json
{
  "id": 1, // Optional. Include only if updating.
  "projectName": "Frontend Revamp", // Required
  "projectCode": "PRJ-001", // Required
  "productId": 1, // Required. Links the project to a product.
  "description": "Revamping the UI",
  "clientName": "Acme Corp",
  "projectManagerId": "EMP-001",
  "startDate": "2023-01-01",
  "endDate": "2023-12-31",
  "status": "PLANNING",
  "budget": 50000.00
}
```
- **Response:** Returns the created/updated project DTO.

### Assign User to Project
- **Endpoint:** `POST /api/project/assign`
- **Purpose:** Assigns an employee to work on a specific project.
- **Frontend Usage:** Used in the "Manage Team" section of a project.
- **Access:** SuperAdmin, Admin
- **Request Body:**
```json
{
  "projectId": 1, // Required
  "username": "jdoe" // Required
}
```
- **Response:** Returns the assignment record object (raw ProjectEmployee entity).

### Get Project Users
- **Endpoint:** `GET /api/project/{projectId}/users`
- **Purpose:** Retrieves all employees assigned to a specific project.
- **Frontend Usage:** Used to list team members on the Project Detail page.
- **Access:** SuperAdmin, Admin, User
- **Response:** List of clean user objects (same format as Get Product Users).

### Delete Project
- **Endpoint:** `DELETE /api/project/{projectId}`
- **Purpose:** Deletes a specific project.
- **Access:** SuperAdmin, Admin
- **Response:** `200 OK` (Empty body)

---

## 📋 3. Task APIs

### Get My Tasks
- **Endpoint:** `GET /api/project/task/getMyTasks`
- **Purpose:** Retrieves all top-level tasks assigned to the currently logged-in user.
- **Frontend Usage:** Used for the user's personal "My Tasks" board or to-do list.
- **Access:** SuperAdmin, Admin, User
- **Response:**
```json
[
  {
    "taskId": 10,
    "title": "Design Login Page",
    "description": "Create Figma mockups",
    "taskStatus": "TODO",
    "deadLine": "2023-06-15",
    "projectId": 1,
    "username": "jdoe"
  }
]
```
- **Notes:** Automatically uses the logged-in user's token to filter tasks. Only returns top-level tasks (not subtasks).

### Create / Update Task
- **Endpoint:** `POST /api/project/task/create`
- **Purpose:** Creates a new task or updates an existing one.
- **Frontend Usage:** Used when adding a new task to a project board.
- **Access:** SuperAdmin, Admin
- **Request Body:**
```json
{
  "taskId": 10, // Optional. Include only if updating.
  "title": "Design Login Page", // Required
  "description": "Create Figma mockups",
  "taskStatus": "TODO",
  "deadLine": "2023-06-15",
  "projectId": 1, // Required
  "username": "jdoe" // Required. Assigns the task to this user.
}
```
- **Response:** Returns the created/updated TaskResponseDto.

### Assign Task to Employee
- **Endpoint:** `POST /api/project/task/assign`
- **Purpose:** Explicitly changes or sets the assigned employee for a task.
- **Frontend Usage:** Used when dragging a task to a different user's swimlane or using a "Reassign" dropdown.
- **Access:** SuperAdmin, Admin
- **Request Body:**
```json
{
  "taskId": 10, // Required
  "username": "janedoe" // Required
}
```
- **Response:** Returns the updated TaskResponseDto.

### Delete Task
- **Endpoint:** `DELETE /api/project/task/{taskId}`
- **Purpose:** Deletes a task.
- **Access:** SuperAdmin, Admin
- **Response:** `200 OK`
- **Notes:** Cannot delete a task if it has existing subtasks.

---

## 🗂️ 4. Subtask APIs

### Get Subtasks for a Task
- **Endpoint:** `GET /api/project/task/subtask/{taskId}`
- **Purpose:** Retrieves all subtasks belonging to a specific parent task.
- **Frontend Usage:** Used when expanding a task card to view its sub-items.
- **Access:** SuperAdmin, Admin, User
- **Path Params:**
  - `taskId` (Long): The ID of the parent task.
- **Response:**
```json
[
  {
    "taskId": 11,
    "parentTaskId": 10,
    "title": "Wireframe the layout",
    "description": "Use Figma for wireframes",
    "taskStatus": "IN_PROGRESS",
    "deadLine": "2023-06-12",
    "projectId": 1,
    "username": "jdoe"
  }
]
```
- **Notes:** Regular users can only view subtasks if they are the assigned employee of the parent task.

### Create / Update Subtask
- **Endpoint:** `POST /api/project/task/subtask/create`
- **Purpose:** Creates or updates a subtask.
- **Frontend Usage:** Used when adding a checklist item or sub-task to an existing task.
- **Access:** SuperAdmin, Admin, User
- **Request Body:**
```json
{
  "taskId": 11, // Optional. Include only if updating.
  "parentTaskId": 10, // Required. Links this to the main task.
  "title": "Wireframe the layout", // Required
  "description": "Use Figma for wireframes",
  "taskStatus": "TODO",
  "deadLine": "2023-06-12",
  "projectId": 1, // Required
  "username": "janedoe" // Required. Who is doing the subtask.
}
```
- **Response:** Returns the created/updated SubTaskDto.
- **Notes:** Regular users can create/assign subtasks **only** if they are the assigned owner of the parent task.

### Delete Subtask
- **Endpoint:** `DELETE /api/project/task/subtask/{taskId}`
- **Purpose:** Deletes a specific subtask.
- **Access:** SuperAdmin, Admin
- **Response:** `200 OK`

---

## 💬 5. Comment APIs

### Get Comments for a Task
- **Endpoint:** `GET /api/project/task/comment/getComments`
- **Purpose:** Fetches the discussion thread for a specific task.
- **Frontend Usage:** Used in the task details side-panel to show the conversation.
- **Access:** SuperAdmin, Admin, User
- **Query Params:**
  - `taskId` (Long): Required. E.g., `?taskId=10`
- **Response:**
```json
[
  {
    "id": 1,
    "description": "I have started working on the wireframes.",
    "username": "jdoe",
    "taskId": 10
  }
]
```
- **Notes:** Regular users can only view comments if they are assigned to the task.

### Add / Edit Comment
- **Endpoint:** `POST /api/project/task/comment/newcomment`
- **Purpose:** Adds a new comment or edits an existing one.
- **Frontend Usage:** Used when submitting the comment input box.
- **Access:** SuperAdmin, Admin, User
- **Request Body:**
```json
{
  "id": 1, // Optional. Include only if editing an existing comment.
  "description": "Updated wireframe progress.", // Required
  "username": "jdoe",
  "taskId": 10 // Required
}
```
- **Response:** Returns the created/updated CommentDto.
- **Notes:** The backend automatically assigns the comment to the currently logged-in user (prevents identity spoofing). Regular users can only edit their *own* comments.

### Delete Comment
- **Endpoint:** `DELETE /api/project/task/comment/{commentId}`
- **Purpose:** Deletes a comment.
- **Access:** SuperAdmin, Admin, User
- **Path Params:**
  - `commentId` (Long): The ID of the comment.
- **Response:** `200 OK`
- **Notes:** Regular users can only delete their *own* comments. Admins can delete any comment.
