export type Task = {
    id: string;
    projectId: string;
    title: string;
    description: string;
    columnId: string;
    priority: "high"|"medium"|"low";
    assigneeId: string;
    startDate: string;
    dueDate: string;
    labelIds: string[]
    dependencies: string[];
}