import type { Project } from "../types/project";

export const projects: Project[] =[
    {
        id: "project-1",
        name: "Website Redesign",
        description: "Redesign the company website and improve the user experience.",
        startDate: "2026-08-01",
        dueDate: "2026-08-16",
        isFavorite: true,
        isArchived: false  
    },
    {
        id: "project-2",
        name: "Mobile Application",
        description: "Develope the first version of the company's mobile application.",
        startDate: "2026-08-05",
        dueDate: "2026-08-30",
        isFavorite: false,
        isArchived: false 
    },
    {
        id: "project-3",
        name: "Marketing Campaign",
        description: "Prepare and launch the new summar marketing campaign.",
        startDate: "2026-08-09",
        dueDate: "2026-08-20",
        isFavorite: true,
        isArchived: false 
    },
    {
        id: "project-4",
        name: "Design System",
        description: "Create a reusable design system for the product team.",
        startDate: "2026-09-01",
        dueDate: "2026-09-18",
        isFavorite: false,
        isArchived: false 
    }
]