import { memo, useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useCompleteAnnouncement } from '../../../../hooks/useCompleteAnnouncement'
import { DUE_CHOICE } from '../../../../hooks/useTaskForm'
import { useTaskDelete } from '../../../../hooks/useTaskDelete'
import { useTaskDrawer } from '../../../../hooks/useTaskDrawer'
import { useTaskGroups } from '../../../../hooks/useTaskGroups'
import { useTaskPlacement } from '../../../../hooks/useTaskPlacement'
import { sumHours } from '../../../../utils/tasks'
import Drawer from '../../../ui/Drawer'
import IconButton from '../../../ui/IconButton'
import TaskForm from '../../tasks/TaskForm'
import CompletedTasks from '../CompletedTasks'
import ProjectHeader from '../ProjectHeader'
import ProjectTaskList from '../ProjectTaskList'
import styles from './ProjectDetail.module.css'

/*
  The open project and its tasks, open ones first and done ones in a fold below. A row that held focus as it moved
  hands it to the same task in its new list, or to the Completed toggle when that list is folded.
  Remount it with the project id as key to switch projects.
*/
function ProjectDetail({ project = {}, rootRef = null, onBack, onEdit, onArchive, onRestore } = {}) {
  const { id = null, name = '' } = project
  const headingRef = useRef(null)
  const completedToggleRef = useRef(null)
  const [focusTaskId, setFocusTaskId] = useState(null)

  const { dated, general } = useTaskGroups(id)
  const tasks = useMemo(() => [...dated, ...general], [dated, general])
  const isComplete = tasks.length > 0 && tasks.every((task) => task.isDone)
  const totalHours = useMemo(() => sumHours(tasks), [tasks])
  const { open, done, movingIds, handleToggle, handleSettle } = useTaskPlacement(tasks)

  const handleMove = useCallback(
    (taskId = '', hadFocus = false) => {
      handleSettle(taskId)
      if (hadFocus) setFocusTaskId(taskId)
    },
    [handleSettle],
  )

  useLayoutEffect(() => {
    if (!focusTaskId) return
    setFocusTaskId(null)
    const checkbox = rootRef?.current?.querySelector(`[data-task-id="${focusTaskId}"] input[type="checkbox"]`)
    ;(checkbox ?? completedToggleRef.current ?? headingRef.current)?.focus()
  }, [focusTaskId, rootRef])
  const { handleDelete } = useTaskDelete({ headingRef })
  const { isOpen, formKey, editingTask, handleNew, handleEdit, handleAdd, handleSave, handleClose, handleClosed } =
    useTaskDrawer()
  useCompleteAnnouncement(`${name} tasks`, isComplete)

  const closeButton = useMemo(
    () => <IconButton label="Close" icon="close" onClick={handleClose} />,
    [handleClose],
  )

  return (
    <div ref={rootRef} className={styles.detail}>
      <ProjectHeader
        project={project}
        headingRef={headingRef}
        hours={totalHours}
        addLabel="Add task"
        onBack={onBack}
        onAdd={handleNew}
        onEdit={onEdit}
        onArchive={onArchive}
        onRestore={onRestore}
      />
      <ProjectTaskList
        tasks={open}
        projectId={id}
        emptyText={done.length > 0 ? 'All done.' : 'No tasks yet.'}
        movingIds={movingIds}
        onToggle={handleToggle}
        onMove={handleMove}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <CompletedTasks
        tasks={done}
        projectId={id}
        toggleRef={completedToggleRef}
        movingIds={movingIds}
        onToggle={handleToggle}
        onMove={handleMove}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <Drawer label={editingTask ? 'Edit task' : 'New task'} isOpen={isOpen} onClose={handleClose} onClosed={handleClosed}>
        <TaskForm
          key={formKey}
          task={editingTask}
          projectId={id}
          initialDueChoice={DUE_CHOICE.NONE}
          onAdd={handleAdd}
          onSave={handleSave}
          headerAction={closeButton}
        />
      </Drawer>
    </div>
  )
}

export default memo(ProjectDetail)
