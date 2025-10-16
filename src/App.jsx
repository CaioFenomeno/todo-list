import InputTask from "./components/InputTask";
import TaskList from "./components/TaskList";
import FilterButtons from "./components/FilterButtons";

function App() {
  console.log("Renderizando App.jsx...");
  return (
    <div>
      <h1>Minha To-do List</h1>
      <FilterButtons />
      <InputTask />
      <TaskList />
    </div>
  );
}

export default App;
