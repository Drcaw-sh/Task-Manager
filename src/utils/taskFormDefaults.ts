import type { TaskFormData } from "../types/taskFormData";

export const taskFormDefaults: TaskFormData = {
    title: "",
    description: "",
    columnId: "",
    priority: "low",
    assigneeId: "",
    startDate: "",
    dueDate: "",
    labelIds: [],
    dependencies: []
}