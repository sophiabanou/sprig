import { memo, useMemo, useRef } from 'react'
import { useCompleteAnnouncement } from '../../../../hooks/useCompleteAnnouncement'
import { DUE_CHOICE } from '../../../../hooks/useTaskForm'
import { useTaskDelete } from '../../../../hooks/useTaskDelete'
import { useTaskDrawer } from '../../../../hooks/useTaskDrawer'
import { useTaskGroups } from '../../../../hooks/useTaskGroups'
import { useTaskMove } from '../../../../hooks/useTaskMove'
import { sumHours } from '../../../../utils/tasks'
import Drawer from '../../../ui/Drawer'
import IconButton from '../../../ui/IconButton'
import CompletedTasks from '../../tasks/CompletedTasks'
import TaskForm from '../../tasks/TaskForm'
import ProjectHeader from '../ProjectHeader'
import ProjectTaskList from '../ProjectTaskList'
import styles from './ProjectDetail.module.css'

/* The open project and its tasks, open ones first and done ones in a fold below. Remount it with the project id as key to switch projects. */
function ProjectDetail({ project = {}, rootRef = null, onBack, onEdit, onArchive, onRestore } = {}) {
  const { id = null, name = '' } = project
  const headingRef = useRef(null)
  const completedToggleRef = useRef(null)

  const { dated, general } = useTaskGroups(id)
  const tasks = useMemo(() => [...dated, ...general], [dated, general])
  const isComplete = tasks.length > 0 && tasks.every((task) => task.isDone)
  const totalHours = useMemo(() => sumHours(tasks), [tasks])
  const { open, done, movingIds, handleToggle, handleMove } = useTaskMove(tasks, {
    rootRef,
    toggleRef: completedToggleRef,
    headingRef,
  })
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
      <CompletedTasks count={done.length} toggleRef={completedToggleRef}>
        <ProjectTaskList
          tasks={done}
          projectId={id}
          label="Completed tasks"
          movingIds={movingIds}
          onToggle={handleToggle}
          onMove={handleMove}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </CompletedTasks>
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
