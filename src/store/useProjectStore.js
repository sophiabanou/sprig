import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/* Projects group work tasks, which point back here through their projectId */
export const useProjectStore = create(
  persist(
    (set, get) => ({
      projects: [],

      addProject: ({ name = '', tone = 'mint' } = {}) => {
        const trimmedName = name.trim()
        if (!trimmedName) return null

        const now = Date.now()
        const project = { id: crypto.randomUUID(), name: trimmedName, tone, isArchived: false, createdAt: now, updatedAt: now }
        set((state) => ({ projects: [...state.projects, project] }))
        return project.id
      },

      updateProject: (id, changes = {}) =>
        set((state) => ({
          projects: state.projects.map((project) =>
            project.id === id ? { ...project, ...changes, updatedAt: Date.now() } : project,
          ),
        })),

      /* Archiving is not an edit, so it leaves the project's date alone */
      setArchived: (id, isArchived = true) =>
        set((state) => ({
          projects: state.projects.map((project) => (project.id === id ? { ...project, isArchived } : project)),
        })),

      /* Returns a snapshot of the project and its place, so restoreProject can undo the removal */
      removeProject: (id) => {
        const { projects } = get()
        const index = projects.findIndex((project) => project.id === id)
        if (index === -1) return null

        set({ projects: projects.filter((project) => project.id !== id) })
        return { project: projects[index], index }
      },

      restoreProject: ({ project = null, index = 0 } = {}) =>
        set((state) => {
          if (!project || state.projects.some((item) => item.id === project.id)) return state
          const projects = [...state.projects]
          projects.splice(Math.min(index, projects.length), 0, project)
          return { projects }
        }),
    }),
    { name: 'todo-projects', version: 1 },
  ),
)
