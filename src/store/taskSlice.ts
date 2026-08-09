import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { tasks } from "../data/taskMock";
import type { Task } from "../types/task";
import type { TaskFormData } from "../types/taskFormData";
import { removeProject } from "./projectSlice"
import { loadTasks } from "../utils/storage";

interface TaskState {
    tasks: Task[];
}

const initialState: TaskState = {
    tasks: loadTasks() ?? tasks
}

const taskSlice = createSlice({
    name: "tasks",
    initialState,

    reducers: {
        addTask(state, action: PayloadAction<{
            projectId: string;
            data: TaskFormData;
        }>) {
            state.tasks.push({
                id: crypto.randomUUID(),
                projectId: action.payload.projectId,
                ...action.payload.data,
            })
        },

        updateTask(state, action: PayloadAction<{
            id: string;
            data: TaskFormData;
        }>) {
            const task = state.tasks.find(
                task => task.id === action.payload.id
            )

            if(task) {
                Object.assign(task, action.payload.data)
            }
        },

        removeTask(state, action: PayloadAction<string>) {
            state.tasks = state.tasks.filter(
                (task) => task.id !== action.payload)
        }
    },

    extraReducers: (builder) => {
            builder.addCase(removeProject, (state, action) => {
                state.tasks = state.tasks.filter(
                    (task) => task.projectId !== action.payload
                )
            })
        }
})

export const { addTask, updateTask, removeTask} = taskSlice.actions;

export default taskSlice.reducer