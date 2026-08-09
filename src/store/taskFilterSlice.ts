import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type PriorityFilter = "all" | "high" | "medium" | "low";

export type SortOptions = 
| "none"  
| "dueDateAsc"  
| "dueDateDesc";

type TaskFilterState = {
    search: string;
    priority: PriorityFilter;
    sortBy: SortOptions;
}

const initialState: TaskFilterState = {
    search: "",
    priority: "all",
    sortBy: "none"
}

const taskFilterSlice = createSlice({
    name: "taskFilter",

    initialState,

    reducers: {
        setSearch(state, action: PayloadAction<string>) {
            state.search = action.payload;
        },

        setPriority(state, action: PayloadAction<PriorityFilter>) {
            state.priority = action.payload
        },

        setSortBy(state, action: PayloadAction<SortOptions>) {
            state.sortBy = action.payload
        },
    }
})

export const {
    setSearch,
    setPriority,
    setSortBy,
} = taskFilterSlice.actions;

export default taskFilterSlice.reducer;