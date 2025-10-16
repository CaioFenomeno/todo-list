import { useState } from "react";
import { useSetRecoilState } from "recoil";
import { tasksAtom } from "../recoil/tasksAtom";

export default function InputTask() {
    const [task, setTask] = useState("");
    const setTasks = useSetRecoilState(tasksAtom);

    const addTask = () => {
        console.log("Valor do input:", task);
        if (task.trim() === "") return;

        setTasks((oldTasks) => [
            ...oldTasks,
            {text: task, completed: false}
        ]);
        setTask("");
    };

    return (
        <div>
            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Adicione uma nova tarefa"
                />
            <button onClick={addTask}>Adicionar</button>
        </div>
    );
}