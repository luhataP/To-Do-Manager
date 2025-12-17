# To-Do Manager
![alt text](image-1.png)

## Project Description

To-Do Manager is a simple and intuitive task management application built with Vue 3 and TypeScript. It allows users to create, update, filter, and delete tasks, with persistent storage using `localStorage`. The app is modular, responsive, and designed for clarity and ease of use.

## Technologies Used

- [Vue 3](https://vuejs.org/) (Composition API)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for fast development and bundling
- HTML5 & CSS3 (Scoped styling)
- LocalStorage for data persistence

## Project Initialization

To set up the project locally:

```bash
git clone https://github.com/your-username/todo-manager.git
cd todo-manager
npm install
```

## Project Initialization

To run the development server:
```bash
npm run dev
```

To build the project for production:
```bash
npm run build
```

## Author

This project was developped by Paulin Loïc Luhata as part of a HTML/Vue learning module at ETNA.  Please feel free to reach out for feedback, it'll help me to become a better developper in the future!

## Code Explanation

The application is structured around reusable Vue 3 components and follows the Composition API pattern with TypeScript for type safety and clarity. Here's a breakdown of the core logic and architecture:

🔹 TaskList.vue
This is the main component that manages the task list. It handles:
- State management:
Uses ref() to create a reactive array of tasks and a string for new task input.
- Persistence:
On component mount (onMounted()), it loads tasks from localStorage using a utility function loadTasks().
It watches the tasks array with watch() and saves changes automatically via saveTasks().
- Task operations:
- addTask(): Adds a new task with a unique ID and default status (Status.TODO).
- removeTask(id): Removes a task by filtering it out of the array.
- updateTask(task): Replaces a task in the array by matching its ID.
- Rendering:
Displays tasks using the TaskItem component and includes the TaskForm for adding new tasks.

🔹 TaskItem.vue
This component is responsible for displaying a single task. It receives a task prop and emits events to the parent:
- Props:
- task: An object of type Task containing id, name, and status.
- Emits:
- 'delete': Triggered when the delete button is clicked.
- 'update': Triggered when the task status is changed via a <select> dropdown.
- Logic:
The component uses emit() to notify the parent of changes, keeping it stateless and reusable.

🔹 TaskForm.vue
This component handles task creation:
- State:
- newTitle: A reactive string bound to the input field.
- error: A string used to display validation messages.
- Validation:
Ensures the task title is not empty before emitting the add-task event.
- Emits:
- 'add-task': Sends a new Task object to the parent when the form is submitted.

🔹 types/task.ts
Defines the core types used throughout the app:
```bash
export enum Status {
  TODO = 'to do',
  IN_PROGRESS = 'in progress',
  DONE = 'done'
}

export interface Task {
  id: number
  name: string
  status: Status
}
```

This ensures consistency and type safety across all components.

🔹 utils/storage.ts
Encapsulates localStorage logic:
- loadTasks(): Reads and parses tasks from localStorage.
- saveTasks(tasks): Serializes and stores the task array.
This abstraction keeps the component logic clean and focused.

🔹Component Communication
The app uses event-based communication:
- Child components (TaskItem, TaskForm) emit events.
- The parent (TaskList) listens and updates the state accordingly.
This pattern keeps components decoupled and maintainable.

🔹TypeScript Benefits
- Prevents runtime errors by enforcing structure (Task, Status)
- Improves IDE support and auto-completion
- Makes the codebase easier to scale and refactor
