import TaskList from "./Components/TaskList";

import ProgressTracker from "./Components/ProgressTracker";

import TaskForm from "./Components/TaskForm";

export default function App() {

  return (
  <div><h1>Hello, Notes App!</h1>
  <ProgressTracker />
  <TaskList />
  <TaskForm />

  <button>Clear All Tasks</button>
  </div>
);
}