import { memo, useId, useMemo, useRef } from 'react'
import { useCompleteAnnouncement } from '../../../../hooks/useCompleteAnnouncement'
import { DUE_CHOICE } from '../../../../hooks/useTaskForm'
import { useTaskDelete } from '../../../../hooks/useTaskDelete'
import { useTaskDrawer } from '../../../../hooks/useTaskDrawer'
import { useTaskGroups } from '../../../../hooks/useTaskGroups'
import { countLeft } from '../../../../utils/tasks'
import Drawer from '../../../ui/Drawer'
import IconButton from '../../../ui/IconButton'
import TaskForm from '../../tasks/TaskForm'
import ProjectHeader from '../ProjectHeader'
import ProjectTaskList from '../ProjectTaskList'
import styles from './ProjectDetail.module.css'

/* The open project and its tasks. Remount it with the project id as key to switch projects. */
function ProjectDetail({ project = {}, rootRef = null, onBack, onEdit, onArchive, onRestore } = {}) {
  const { id = null, name = '' } = project
  const headingRef = useRef(null)
  const tasksHeadingId = useId()

  const { dated, general } = useTaskGroups(id)
  const tasks = useMemo(() => [...dated, ...general], [dated, general])
  const isComplete = tasks.length > 0 && tasks.every((task) => task.isDone)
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
        addLabel="Add task"
        onBack={onBack}
        onAdd={handleNew}
        onEdit={onEdit}
        onArchive={onArchive}
        onRestore={onRestore}
      />
      <section className={styles.tasks} aria-labelledby={tasksHeadingId}>
        <div className={styles.bar}>
          <h4 id={tasksHeadingId} className={`${styles.heading} textButton`}>
            Tasks
          </h4>
          {tasks.length > 0 && <span className={`${styles.count} textCaption`}>{countLeft(tasks)}</span>}
        </div>
        <ProjectTaskList tasks={tasks} projectId={id} onEdit={handleEdit} onDelete={handleDelete} />
      </section>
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
