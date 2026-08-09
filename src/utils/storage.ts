import type { Project } from "../types/project";
import type { Task } from "../types/task";

const saveProjects = (projects: Project[]) => {
    localStorage.setItem("projects", JSON.stringify(projects))
}

const saveTasks = (tasks: Task[]) => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

const loadProjects = (): Project[] | null => {
    const data = localStorage.getItem("projects");

    return data ? JSON.parse(data) : null;
}

const loadTasks = (): Task[] | null => {
    const data = localStorage.getItem("tasks");

    return data ? JSON.parse(data) : null
}

export {saveProjects, saveTasks, loadProjects, loadTasks}