import { useCallback, useState } from 'react'
import { useAnnouncerStore } from '../store/useAnnouncerStore'
import { useProjectStore } from '../store/useProjectStore'
import { useToastStore } from '../store/useToastStore'
import { useFormDrawer } from './useFormDrawer'
import { useProjectDelete } from './useProjectDelete'

/* The project to open once the given one is put away: the next active one, or the one before it */
const getNeighbor = (projects = [], id = '') => {
  const index = projects.findIndex((project) => project.id === id)
  if (index === -1) return null
  return projects[index + 1] ?? projects[index - 1] ?? null
}

/*
  Adding, editing, archiving, restoring and deleting projects. The drawer holds the project form for a new project or
  the one being edited. Archiving and deleting open the next active project and offer to undo it in a toast, which
  returns focus to the page heading when it closes. Deleting starts from the drawer, so it waits until the drawer has closed.
*/
export function useProjectActions({ activeProjects = [], headingRef = null, onAdded, selectProject } = {}) {
  const setArchived = useProjectStore((state) => state.setArchived)
  const announce = useAnnouncerStore((state) => state.announce)
  const showToast = useToastStore((state) => state.showToast)
  const { isOpen, formKey, handleOpen, handleClose, handleClosed, closeThen, closeWithMessage } = useFormDrawer()
  const [editingProject, setEditingProject] = useState(null)
  const { handleDelete: deleteProject } = useProjectDelete({ headingRef, selectProject })

  const handleNew = useCallback(() => {
    setEditingProject(null)
    handleOpen()
  }, [handleOpen])

  const handleEdit = useCallback(
    (project = {}) => {
      setEditingProject(project)
      handleOpen()
    },
    [handleOpen],
  )

  const handleAdd = useCallback(
    (project = {}) => {
      onAdded?.(project)
      closeWithMessage(`Project added: ${project.name}`)
    },
    [onAdded, closeWithMessage],
  )

  const handleSave = useCallback(
    (project = {}) => closeWithMessage(`Project updated: ${project.name}`),
    [closeWithMessage],
  )

  const handleArchive = useCallback(
    ({ id = '', name = '' } = {}) => {
      const nextProject = getNeighbor(activeProjects, id)
      setArchived(id, true)
      selectProject?.(nextProject?.id ?? null)
      announce(`Project archived: ${name}`)
      showToast({
        message: `Project archived: ${name}`,
        actionLabel: 'Undo',
        returnFocus: headingRef?.current,
        onAction: () => {
          setArchived(id, false)
          selectProject?.(id)
          announce(`Project restored: ${name}`)
        },
      })
    },
    [activeProjects, headingRef, setArchived, selectProject, announce, showToast],
  )

  const handleRestore = useCallback(
    ({ id = '', name = '' } = {}) => {
      setArchived(id, false)
      announce(`Project restored: ${name}`)
    },
    [setArchived, announce],
  )

  const handleDelete = useCallback(
    (project = {}) =>
      closeThen(() => {
        const nextProject = getNeighbor(activeProjects, project.id)
        deleteProject(project)
        selectProject?.(nextProject?.id ?? null)
      }),
    [activeProjects, closeThen, deleteProject, selectProject],
  )

  return {
    isOpen,
    formKey,
    editingProject,
    handleNew,
    handleEdit,
    handleAdd,
    handleSave,
    handleArchive,
    handleRestore,
    handleDelete,
    handleClose,
    handleClosed,
  }
}
