# Tasks API Documentation

This document provides detailed instructions on how to use the Tasks API endpoints.

---

## Base URL

All API endpoints are relative to the following base URL: `http://localhost:3000`

---

## Task Object

A task object has the following structure:

```json
{
  "id": 1,
  "title": "My first task",
  "completed": false
}
```

---

## Endpoints

### 1. Get All Tasks

-   **Endpoint**: `GET /tasks`
-   **Description**: Retrieves a list of all tasks.
-   **Request Body**: None.
-   **Success Response**:
    -   **Code**: `200 OK`
    -   **Content**: An array of task objects.
    ```json
    [
      {
        "id": 1,
        "title": "Buy groceries",
        "completed": false
      },
      {
        "id": 2,
        "title": "Walk the dog",
        "completed": true
      }
    ]
    ```

---

### 2. Create a New Task

-   **Endpoint**: `POST /tasks`
-   **Description**: Adds a new task to the list.
-   **Request Body**:
    ```json
    {
      "title": "A new task title",
      "completed": false 
    }
    ```
-   **Validation**:
    -   `title` is required and must be a non-empty string.
-   **Success Response**:
    -   **Code**: `201 Created`
    -   **Content**: The newly created task object.
    ```json
    {
      "id": 3,
      "title": "A new task title",
      "completed": false
    }
    ```
-   **Error Response**:
    -   **Code**: `400 Bad Request`
    -   **Content**: If the title is missing.
    ```json
    {
      "error": "Title is required"
    }
    ```

---

### 3. Update a Task

-   **Endpoint**: `PUT /tasks/:id`
-   **Description**: Updates an existing task by its ID.
-   **URL Parameters**:
    -   `id` (required): The ID of the task to update.
-   **Request Body**:
    ```json
    {
      "title": "Updated task title", 
      "completed": true 
    }
    ```
-   **Validation**:
    -   `title` must be a non-empty string if provided.
    -   `completed` must be a boolean if provided.
-   **Success Response**:
    -   **Code**: `200 OK`
    -   **Content**: The updated task object.
    ```json
    {
      "id": 1,
      "title": "Updated task title",
      "completed": true
    }
    ```
-   **Error Responses**:
    -   **Code**: `400 Bad Request`
        -   If the ID is invalid.
        ```json
        { "error": "Invalid task id" }
        ```
        -   If the title is invalid.
        ```json
        { "error": "Title must be a non-empty string" }
        ```
    -   **Code**: `404 Not Found`
        -   If the task with the given ID does not exist.
        ```json
        { "error": "Task not found" }
        ```

---

### 4. Delete a Task

-   **Endpoint**: `DELETE /tasks/:id`
-   **Description**: Deletes a task by its ID.
-   **URL Parameters**:
    -   `id` (required): The ID of the task to delete.
-   **Success Response**:
    -   **Code**: `204 No Content`
-   **Error Responses**:
    -   **Code**: `400 Bad Request`
        -   If the ID is invalid.
        ```json
        { "error": "Invalid task id" }
        ```
    -   **Code**: `404 Not Found`
        -   If the task with the given ID does not exist.
        ```json
        { "error": "Task not found" }
        ```

---

### 5. Toggle Task Completion

-   **Endpoint**: `PATCH /tasks/:id/completed`
-   **Description**: Toggles the `completed` status of a task.
-   **URL Parameters**:
    -   `id` (required): The ID of the task.
-   **Request Body**: None.
-   **Success Response**:
    -   **Code**: `200 OK`
    -   **Content**: The updated task object.
    ```json
    {
      "id": 1,
      "title": "My first task",
      "completed": true 
    }
    ```
-   **Error Responses**:
    -   **Code**: `400 Bad Request`
        -   If the ID is invalid.
        ```json
        { "error": "Invalid task id" }
        ```
    -   **Code**: `404 Not Found`
        -   If the task with the given ID does not exist.
        ```json
        { "error": "Task not found" }
        ```