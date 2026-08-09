import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Project } from "../types/project";
import type { ProjectFormData } from "../types/projectFormData";
import { projects } from "../data/projectMock";
import { loadProjects } from "../utils/storage";

interface ProjectState {
    projects: Project[];
}

const initialState: ProjectState = {
    projects: loadProjects() ?? projects 
}

const projectSlice = createSlice({
    name: "projects",
    initialState,

    reducers: {
        addProject(state, action: PayloadAction<ProjectFormData>) {
            state.projects.push({
                id: crypto.randomUUID(),
                isFavorite: false,
                isArchived: false,
                ...action.payload
            });
        },

        updateProject(state, action: PayloadAction<Project>) {
            const index = state.projects.findIndex(
                (p) => p.id === action.payload.id
            );

            if (index !== -1) {
                state.projects[index] = action.payload;
            }
        },

        removeProject(state, action: PayloadAction<string>) {
            state.projects = state.projects.filter(
                (project) => project.id !== action.payload)
        },

        toggleFavorite(state, action: PayloadAction<string>) {
            const project = state.projects.find(
                (p) => p.id === action.payload
            );
            if (project) {
                project.isFavorite = !project.isFavorite;
            } 
            console.log("star")
        },
        
        toggleArchive(state, action: PayloadAction<string>) {
            console.log(action.payload)
            const project = state.projects.find(
                (project) => project.id === action.payload
            );
            console.log(project?.id)
            if(project) {
                project.isArchived = !project.isArchived;
            }
        }
    }
});

export const { addProject, 
    updateProject, 
    removeProject,
    toggleFavorite,
    toggleArchive
 } = projectSlice.actions;

export default projectSlice.reducer;