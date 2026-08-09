import { columns } from "../data/columnMock";
import { labels } from "../data/labelMock";
import { users } from "../data/userMock"
import type { Task } from "../types/task";

const getTaskAssignee = (task: Task) => {
    return users.find((user) => user.id === task.assigneeId);
};

const getTaskColumn = (task: Task) => {
    return columns.find((column) => column.id === task.columnId);
;}

const getTaskLabels = (task: Task) => {
    return labels.filter((label) => task.labelIds.includes(label.id));
};

const getDataFormat = (data: string) => {
    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short"
    }).format(new Date(data))
}

export {
    getTaskAssignee,
    getTaskColumn,
    getTaskLabels,
    getDataFormat
}