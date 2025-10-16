import { selector } from 'recoil';
import { tasksAtom } from './tasksAtom';
import { filterAtom } from './filterAtom';

export const filteredTasksSelector = selector({
    key:  "filteredTasksSelector",
    get: ({get}) => {
        const filter = get(filterAtom);
        const tasks = get(tasksAtom);

        if (filter === "concluidas") {
            return tasks.filter((t) => t.completed);
        }
        if (filter === "pendentes") {
            return tasks.filter((t) => !t.completed);
        }

        return tasks;
    },

    });