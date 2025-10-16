import { useRecoilState, useRecoilValue } from "recoil";
import { tasksAtom } from "../recoil/tasksAtom";
import { filteredTasksSelector } from "../recoil/filteredTasksSelector";

export default function TaskList() {
  const [tasks, setTasks] = useRecoilState(tasksAtom);
  const filteredTasks = useRecoilValue(filteredTasksSelector);

  const toggleComplete=(index)=>{
    setTasks((oldTasks)=>
      oldTasks.map((task, i)=>
        i===index ? {...task, completed: !task.completed} : task
      )
    );
  }
  
  
  const removeTask = (index) => {
    setTasks((oldTasks) => oldTasks.filter((_, i) => i !== index));
  };

    if (!tasks || tasks.length === 0) {
  return <p>Nenhuma tarefa ainda 😴</p>;
}


  return (
    <ul>
      {filteredTasks.map((task) => {
        const index = tasks.indexOf(task);

        return (
        <li key={index}>
          <span
            style={{
              textDecoration: task.completed ? "line-through" : "none", color: "black"
                  }}
                  >
            {task.text || "SEM TEXTO"}
          </span>
          <button onClick={() => toggleComplete(index)}>
            {task.completed ? "Desmarcar" : "Completar"}
          </button>
          <button onClick={() => removeTask(index)}>Remover</button>
        </li>
        );
      })}
    </ul>
  );
}