import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/* Version 2 adds projectId, so tasks saved before it are personal tasks. Version 3 adds hoursSpent. */
function migrate(persisted = {}, version = 0) {
  if (version >= 3) return persisted
  const tasks = (persisted.tasks ?? []).map((task) => ({ projectId: null, hoursSpent: null, ...task }))
  return { ...persisted, tasks }
}

/* A task with no projectId is a personal task. Work tasks carry the id of their project. */
export const useTaskStore = create(
  persist(
    (set, get) => ({
      tasks: [],

      addTask: ({ title = '', description = '', dueDate = null, projectId = null, hoursSpent = null } = {}) => {
        const trimmedTitle = title.trim()
        if (!trimmedTitle) return null

        const task = {
          id: crypto.randomUUID(),
          title: trimmedTitle,
          description: description.trim(),
          dueDate,
          projectId,
          hoursSpent,
          isDone: false,
          createdAt: Date.now(),
          completedAt: null,
        }
        set((state) => ({ tasks: [...state.tasks, task] }))
        return task.id
      },

      updateTask: (id, changes = {}) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, ...changes } : task)),
        })),

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, isDone: !task.isDone, completedAt: task.isDone ? null : Date.now() }
              : task,
          ),
        })),

      /* Returns a snapshot of the task and its place, so restoreTask can undo the removal */
      removeTask: (id) => {
        const { tasks } = get()
        const index = tasks.findIndex((task) => task.id === id)
        if (index === -1) return null

        set({ tasks: tasks.filter((task) => task.id !== id) })
        return { task: tasks[index], index }
      },

      restoreTask: ({ task = null, index = 0 } = {}) =>
        set((state) => {
          if (!task || state.tasks.some((item) => item.id === task.id)) return state
          const tasks = [...state.tasks]
          tasks.splice(Math.min(index, tasks.length), 0, task)
          return { tasks }
        }),

      /* Removes every task of a project. Returns each task with its place, in list order, for restoreTasks. */
      removeProjectTasks: (projectId) => {
        const { tasks } = get()
        const removed = tasks
          .map((task, index) => ({ task, index }))
          .filter(({ task }) => task.projectId === projectId)
        if (removed.length > 0) set({ tasks: tasks.filter((task) => task.projectId !== projectId) })
        return removed
      },

      /* Inserting in list order puts every task back at its old place */
      restoreTasks: (entries = []) =>
        set((state) => {
          const tasks = [...state.tasks]
          entries.forEach(({ task = null, index = 0 } = {}) => {
            if (!task || tasks.some((item) => item.id === task.id)) return
            tasks.splice(Math.min(index, tasks.length), 0, task)
          })
          return { tasks }
        }),

      clearCompleted: (projectId = null) =>
        set((state) => ({ tasks: state.tasks.filter((task) => !task.isDone || task.projectId !== projectId) })),
    }),
    { name: 'todo-tasks', version: 3, migrate },
  ),
)
