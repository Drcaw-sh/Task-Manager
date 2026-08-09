import type { Column } from "../types/column";
import type { Task } from "../types/task";

export const calcProjectProgress = (tasks: Task[], columns: Column[]): number => {
    if (tasks.length === 0) return 0;

    const doneColumn = columns.find((column) => column.title.toLowerCase() === "done");

    if (!doneColumn) return 0;

    const doneTasks = tasks.filter((task) => task.columnId === doneColumn.id);

    return Math.round((doneTasks.length / tasks.length) * 100);
}