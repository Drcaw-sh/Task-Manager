import { configureStore } from "@reduxjs/toolkit";
import taskFilterReducer from "./taskFilterSlice"
import projectReducer from "./projectSlice"
import taskReducer from "./taskSlice"

export const store = configureStore({
    reducer: {
        taskFilter: taskFilterReducer,
        project: projectReducer,
        task: taskReducer
    },
})

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;